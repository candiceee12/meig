import express from 'express';
import axios from 'axios';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';
import QRCode from 'qrcode';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(join(__dirname, 'public')));

// Credenciais FuriaPay (invertidas na API - username é secret, password é public)
const FURIAPAY_USERNAME = process.env.FURIAPAY_SECRET_KEY || 'furiapay_live_OywJdUu87hUPhvMhKILhjXsz9SoYc0qF';
const FURIAPAY_PASSWORD = process.env.FURIAPAY_PUBLIC_KEY || 'sk_live_kDx5GWyVher3D7zbGmCkB6t5QqImtcxo';

// Utilidades
function onlyDigits(str) {
  return String(str).replace(/\D/g, '');
}

function isValidCPF(cpf) {
  cpf = onlyDigits(cpf);
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf[i]) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf[i]) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf[10])) return false;

  return true;
}

function sanitizeName(name) {
  return String(name)
    .trim()
    .replace(/[^a-záéíóúâêôãõç\s]/gi, '')
    .substring(0, 100);
}

// API: Criar Pagamento
app.post('/api/furiapay-create', async (req, res) => {
  try {
    const { amount, payment_method, cpf, name, email, phone, card, installments, pix_expires_in_days, boleto_expires_in_days, item_title } = req.body;

    // Validações - amount em centavos (ex: 12050 = R$ 120.50)
    const amountInCents = Math.round(parseFloat(amount) * 100);
    if (!amount || amountInCents < 1) {
      return res.status(400).json({ ok: false, error: 'Valor inválido.' });
    }

    if (!['pix', 'credit_card', 'boleto'].includes(payment_method)) {
      return res.status(400).json({ ok: false, error: 'Método de pagamento inválido.' });
    }

    const cleanCPF = onlyDigits(cpf || '');
    if (!isValidCPF(cleanCPF)) {
      return res.status(400).json({ ok: false, error: 'CPF inválido.' });
    }

    if (!name || name.length < 3) {
      return res.status(400).json({ ok: false, error: 'Nome inválido.' });
    }

    // Basic Auth
    const auth = Buffer.from(`${FURIAPAY_USERNAME}:${FURIAPAY_PASSWORD}`).toString('base64');

    // Preparar payload
    const payload = {
      amount: amountInCents,
      payment_method,
      postback_url: `${process.env.APP_URL || 'https://pagmei-regularizacao.vercel.app'}/api/furiapay-webhook`,
      customer: {
        name: sanitizeName(name),
        email: String(email).trim(),
        document: {
          number: cleanCPF,
          type: 'cpf'
        },
        phone: '+55' + onlyDigits(phone || '').slice(-10)
      },
      items: [
        {
          title: item_title || 'Pagamento',
          unit_price: amountInCents,
          quantity: 1,
          tangible: false
        }
      ],
      metadata: {
        provider: 'meisales'
      }
    };

    // Config específica por método
    if (payment_method === 'pix') {
      payload.pix = { expires_in_days: parseInt(pix_expires_in_days) || 1 };
    } else if (payment_method === 'boleto') {
      payload.boleto = { expires_in_days: parseInt(boleto_expires_in_days) || 7 };
    } else if (payment_method === 'credit_card') {
      if (!card) return res.status(400).json({ ok: false, error: 'Dados do cartão obrigatórios.' });
      payload.card = {
        number: onlyDigits(card.number || ''),
        holder_name: String(card.holder_name || '').toUpperCase().trim(),
        expiration_month: parseInt(card.expiration_month) || 0,
        expiration_year: parseInt(card.expiration_year) || 0,
        cvv: onlyDigits(card.cvv || '')
      };
      payload.installments = parseInt(installments) || 1;
    }

    // Requisição FuriaPay
    const response = await axios.post('https://api.furiapayapp.com/v1/payment-transaction/create', payload, {
      headers: { Authorization: `Basic ${auth}` }
    });

    const data = response.data?.data?.[0];
    if (!data) {
      return res.status(502).json({ ok: false, error: 'Dados inválidos na resposta.' });
    }

    const result = {
      ok: true,
      transaction_id: data.id,
      status: data.status || 'PENDING',
      amount: data.amount || amount,
      payment_method
    };

    if (payment_method === 'pix' && data.pix?.[0]) {
      const pix = data.pix[0];
      result.pix_code = pix.qr_code;
      result.pix_url = pix.url;
      result.pix_expiration = pix.expiration_date;
    } else if (payment_method === 'boleto' && data.boleto?.[0]) {
      result.boleto_expires_in_days = data.boleto[0].expires_in_days;
    }

    res.json(result);
  } catch (error) {
    console.error('FuriaPay Error:', error.message);
    res.status(error.response?.status || 502).json({
      ok: false,
      error: `Falha ao criar transação (${error.response?.status || 'error'}).`
    });
  }
});

// API: Info Transação
app.get('/api/furiapay-info', async (req, res) => {
  try {
    const transactionId = String(req.query.id || '').trim();

    if (!transactionId) {
      return res.status(400).json({ ok: false, error: 'ID da transação obrigatório.' });
    }

    const auth = Buffer.from(`${FURIAPAY_USERNAME}:${FURIAPAY_PASSWORD}`).toString('base64');

    const response = await axios.get(
      `https://api.furiapayapp.com/v1/payment-transaction/info/${encodeURIComponent(transactionId)}`,
      { headers: { Authorization: `Basic ${auth}` } }
    );

    res.json({ ok: true, data: response.data });
  } catch (error) {
    console.error('FuriaPay Error:', error.message);
    res.status(error.response?.status || 502).json({
      ok: false,
      error: `Falha ao buscar transação (${error.response?.status || 'error'}).`
    });
  }
});

// API: Consultar CNPJ
app.get(['/api/cnpj', '/api/cnpj.php'], async (req, res) => {
  try {
    const cnpj = onlyDigits(req.query.cnpj || '');

    if (cnpj.length !== 14) {
      return res.status(400).json({ ok: false, error: 'CNPJ inválido — informe 14 dígitos.' });
    }

    try {
      const response = await axios.get(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`, {
        timeout: 5000
      });

      return res.json({
        ok: true,
        data: {
          cnpj,
          razao_social: response.data.nome || response.data.razao_social || 'Empresa',
          endereco: {
            logradouro: response.data.logradouro || '',
            numero: response.data.numero || '',
            complemento: response.data.complemento || '',
            bairro: response.data.bairro || '',
            municipio: response.data.municipio || '',
            uf: response.data.uf || '',
            cep: response.data.cep || ''
          }
        }
      });
    } catch (error) {
      // Fallback se API indisponível
      return res.json({
        ok: true,
        data: {
          cnpj,
          razao_social: 'Empresa',
          endereco: {}
        },
        warning: 'Serviço de consulta temporariamente indisponível.'
      });
    }
  } catch (error) {
    console.error('CNPJ Error:', error.message);
    res.status(500).json({ ok: false, error: 'Erro ao consultar CNPJ.' });
  }
});

// API: Gerar PIX
app.post(['/api/pix', '/api/pix.php'], async (req, res) => {
  try {
    // Suporta ambos os formatos: dados no root ou dentro de "data"
    const inputData = req.body.data || req.body;

    // Aceita tanto "amount" (em reais) quanto "amountCents" (em centavos)
    let amountInCents = parseInt(inputData.amountCents) || Math.round(parseFloat(inputData.amount) * 100);

    const { cpf, name, nome, email, phone, expires_in_days, item_title } = inputData;
    const clientName = name || nome;

    if (!amountInCents || amountInCents < 1) {
      return res.status(400).json({ ok: false, error: 'Valor inválido.' });
    }

    const cleanCPF = onlyDigits(cpf || '');
    if (!isValidCPF(cleanCPF)) {
      return res.status(400).json({ ok: false, error: 'CPF inválido.' });
    }

    if (!clientName || clientName.length < 3) {
      return res.status(400).json({ ok: false, error: 'Nome inválido.' });
    }

    const auth = Buffer.from(`${FURIAPAY_USERNAME}:${FURIAPAY_PASSWORD}`).toString('base64');

    const payload = {
      amount: amountInCents,
      payment_method: 'pix',
      postback_url: `${process.env.APP_URL || 'https://pagmei-regularizacao.vercel.app'}/api/furiapay-webhook`,
      customer: {
        name: sanitizeName(clientName),
        email: String(email).trim(),
        document: {
          number: cleanCPF,
          type: 'cpf'
        },
        phone: '+55' + onlyDigits(phone || '').slice(-10)
      },
      items: [
        {
          title: item_title || 'Pagamento PIX',
          unit_price: amountInCents,
          quantity: 1,
          tangible: false
        }
      ],
      pix: {
        expires_in_days: Math.min(parseInt(expires_in_days) || 1, 30)
      },
      metadata: {
        provider: 'meisales'
      }
    };

    const response = await axios.post('https://api.furiapayapp.com/v1/payment-transaction/create', payload, {
      headers: { Authorization: `Basic ${auth}` }
    });

    const responseData = response.data;
    let data = responseData?.data?.[0] || responseData?.data || responseData;

    if (!data || !data.id) {
      return res.status(502).json({ ok: false, error: 'Dados inválidos na resposta.' });
    }

    const pixData = data.pix?.[0] || data.pix;
    const qrCode = pixData?.qr_code || null;

    let qrImage = null;
    if (qrCode) {
      try {
        qrImage = await QRCode.toDataURL(qrCode, { width: 300, margin: 1 });
      } catch (err) {
        console.error('QR generation error:', err);
      }
    }

    res.json({
      ok: true,
      hash: data.id,
      transaction_id: data.id,
      status: data.status || 'PENDING',
      amount: (amountInCents / 100).toFixed(2),
      pixCode: qrCode,
      qr_code: qrCode,
      qr_image: qrImage,
      qr_code_url: pixData?.url || null,
      expiration_date: pixData?.expiration_date || null,
      copy_and_paste: qrCode,
      expires_in_days: Math.min(parseInt(expires_in_days) || 1, 30)
    });
  } catch (error) {
    console.error('PIX Error:', error.message);
    res.status(error.response?.status || 502).json({
      ok: false,
      error: `Falha ao gerar PIX (${error.response?.status || 'error'}).`
    });
  }
});

// API: Consultar Status do PIX
app.get(['/api/pix-status', '/api/pix-status.php'], async (req, res) => {
  try {
    const hash = String(req.query.hash || '').trim();

    if (!hash || hash.length < 3) {
      return res.status(400).json({ ok: false, error: 'Hash inválido.' });
    }

    const auth = Buffer.from(`${FURIAPAY_USERNAME}:${FURIAPAY_PASSWORD}`).toString('base64');

    const response = await axios.get(
      `https://api.furiapayapp.com/v1/payment-transaction/info/${encodeURIComponent(hash)}`,
      { headers: { Authorization: `Basic ${auth}` } }
    );

    const responseData = response.data;
    let data = responseData?.data?.[0] || responseData?.data || responseData;

    if (!data || !data.id) {
      return res.status(502).json({ ok: false, error: 'Transação não encontrada.' });
    }

    // Mapear status da FuriaPay para status esperado pelo frontend
    let frontendStatus = data.status || 'PENDING';
    if (frontendStatus === 'PAID' || frontendStatus === 'approved') {
      frontendStatus = 'paid';
    } else if (frontendStatus === 'CANCELED' || frontendStatus === 'canceled') {
      frontendStatus = 'canceled';
    } else if (frontendStatus === 'EXPIRED' || frontendStatus === 'expired') {
      frontendStatus = 'expired';
    } else if (frontendStatus === 'PENDING') {
      frontendStatus = 'pending';
    }

    res.json({
      ok: true,
      hash: data.id,
      transaction_id: data.id,
      status: frontendStatus,
      amount: data.amount || null,
      payment_method: data.payment_method || null,
      created_at: data.created_at || null,
      updated_at: data.updated_at || null
    });
  } catch (error) {
    console.error('PIX Status Error:', error.message);
    res.status(error.response?.status || 502).json({
      ok: false,
      error: `Falha ao consultar status (${error.response?.status || 'error'}).`
    });
  }
});

// Webhook
app.post('/api/furiapay-webhook', (req, res) => {
  console.log('Webhook recebido:', req.body);
  res.json({ ok: true });
});

// Página completa de PIX com CNPJ
app.get('/pix', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Gerador de PIX - MeiSales</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          max-width: 500px;
          width: 100%;
          padding: 40px;
        }
        h1 { color: #333; margin-bottom: 30px; text-align: center; }
        .form-group { margin-bottom: 20px; }
        label { display: block; color: #555; font-weight: 500; margin-bottom: 8px; }
        input, textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 14px;
          font-family: inherit;
        }
        input:focus, textarea:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102,126,234,0.1); }
        button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 16px;
          transition: transform 0.2s;
        }
        button:hover:not(:disabled) { transform: translateY(-2px); }
        button:disabled { opacity: 0.6; cursor: not-allowed; }
        .qr-section {
          margin-top: 30px;
          padding-top: 30px;
          border-top: 1px solid #eee;
          text-align: center;
        }
        .qr-section img {
          max-width: 300px;
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 10px;
          margin: 20px 0;
          background: #f9f9f9;
        }
        .copy-section {
          background: #f5f5f5;
          padding: 15px;
          border-radius: 6px;
          margin: 15px 0;
        }
        .copy-section textarea {
          font-size: 12px;
          font-family: 'Courier New', monospace;
          margin-bottom: 10px;
        }
        .info-table {
          width: 100%;
          margin-top: 20px;
          font-size: 14px;
        }
        .info-table tr { border-bottom: 1px solid #eee; }
        .info-table td { padding: 8px 0; }
        .info-table td:first-child { font-weight: 600; color: #667eea; width: 40%; }
        .error { color: #dc3545; background: #f8d7da; padding: 12px; border-radius: 6px; margin-bottom: 20px; }
        .success { color: #155724; background: #d4edda; padding: 12px; border-radius: 6px; margin-bottom: 20px; }
        .loading { text-align: center; color: #667eea; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>💳 Gerador de PIX</h1>

        <div class="form-group">
          <label>Valor (R$)</label>
          <input type="number" id="amount" placeholder="Ex: 150.00" value="50.00" step="0.01">
        </div>

        <div class="form-group">
          <label>CPF</label>
          <input type="text" id="cpf" placeholder="Ex: 12345678900" value="87533084179">
        </div>

        <div class="form-group">
          <label>Nome Completo</label>
          <input type="text" id="nome" placeholder="Ex: João Silva" value="Teste">
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" id="email" placeholder="Ex: joao@example.com" value="teste@example.com">
        </div>

        <div class="form-group">
          <label>Telefone</label>
          <input type="tel" id="phone" placeholder="Ex: 11999999999" value="11999999999">
        </div>

        <button id="btnGerar" onclick="gerarPix()">Gerar PIX</button>

        <div id="resultado"></div>
      </div>
    </body>
    <script>
      async function gerarPix() {
        const amount = parseFloat(document.getElementById('amount').value);
        const cpf = document.getElementById('cpf').value;
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const btn = document.getElementById('btnGerar');

        if (!amount || amount <= 0) {
          mostrarErro('Valor inválido');
          return;
        }

        btn.disabled = true;
        btn.textContent = 'Gerando...';

        try {
          const res = await fetch('/api/pix.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amountCents: Math.round(amount * 100),
              cpf,
              nome,
              email,
              phone
            })
          });

          const data = await res.json();

          if (data.ok) {
            mostrarSucesso(data);
          } else {
            mostrarErro(data.error);
          }
        } catch (err) {
          mostrarErro('Erro ao gerar PIX: ' + err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = 'Gerar PIX';
        }
      }

      function mostrarSucesso(data) {
        const html = \`
          <div class="success">✓ PIX Gerado com Sucesso!</div>
          <div class="qr-section">
            <img src="\${data.qr_image}" alt="QR Code PIX">
            <div class="copy-section">
              <label>Código para Copiar e Colar:</label>
              <textarea readonly onclick="this.select()">\${data.copy_and_paste}</textarea>
              <button onclick="copiarCodigo('\${data.copy_and_paste}')">📋 Copiar Código</button>
            </div>
            <table class="info-table">
              <tr><td>ID:</td><td>\${data.transaction_id}</td></tr>
              <tr><td>Valor:</td><td>R$ \${data.amount}</td></tr>
              <tr><td>Status:</td><td>\${data.status}</td></tr>
              <tr><td>Expira em:</td><td>\${new Date(data.expiration_date).toLocaleString('pt-BR')}</td></tr>
            </table>
          </div>
        \`;
        document.getElementById('resultado').innerHTML = html;
      }

      function mostrarErro(mensagem) {
        document.getElementById('resultado').innerHTML = \`<div class="error">❌ \${mensagem}</div>\`;
      }

      function copiarCodigo(codigo) {
        navigator.clipboard.writeText(codigo).then(() => {
          alert('Código copiado!');
        });
      }
    </script>
  </body>
    </html>
  `);
});

// Gerar imagem do QR code
app.get('/api/qrcode', async (req, res) => {
  try {
    const { code } = req.query;
    if (!code) {
      return res.status(400).json({ ok: false, error: 'QR code não fornecido.' });
    }

    const qrImage = await QRCode.toDataURL(code, { width: 300, margin: 1 });
    res.json({ ok: true, qr_image: qrImage });
  } catch (error) {
    console.error('QR Code Error:', error);
    res.status(500).json({ ok: false, error: 'Erro ao gerar QR code.' });
  }
});

// Servir arquivos estáticos (fallback para index.html)
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
