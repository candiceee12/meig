// Injetar widget PIX após o React carregar
(function() {
  // Usar requestAnimationFrame para garantir que o DOM está pronto
  requestAnimationFrame(() => {
    setTimeout(() => {
      console.log('✓ Injetando widget PIX...');
      criarWidgetPix();
    }, 1000);
  });

  function criarWidgetPix() {
    // Evitar duplicatas
    if (document.getElementById('pix-widget-container')) return;

    // Criar estilo
    const style = document.createElement('style');
    style.textContent = `
      #pix-widget-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 360px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        padding: 20px;
        z-index: 99999 !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        max-height: 80vh;
        overflow-y: auto;
        pointer-events: auto !important;
      }
      #pix-widget-container * { box-sizing: border-box; }
      #pix-widget-container input, #pix-widget-container textarea {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-family: inherit;
        margin-bottom: 12px;
      }
      #pix-widget-container button {
        width: 100%;
        padding: 10px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        transition: transform 0.2s;
      }
      #pix-widget-container button:hover {
        transform: translateY(-2px);
      }
      #pix-widget-container img {
        max-width: 100%;
        margin: 15px 0;
        border-radius: 8px;
      }
    `;
    document.head.appendChild(style);

    // Criar container
    const container = document.createElement('div');
    container.id = 'pix-widget-container';
    container.innerHTML = `
      <div style="text-align: center;">
        <h3 style="margin: 0 0 15px 0; color: #333; font-size: 18px;">💳 Gerar PIX</h3>
        <input type="number" id="pix-valor" placeholder="Valor (R$)" value="50" step="0.01">
        <input type="text" id="pix-cpf" placeholder="CPF" value="87533084179">
        <input type="text" id="pix-nome" placeholder="Nome" value="Cliente">
        <button onclick="window.pixInjetor.gerar()">Gerar PIX</button>
        <div id="pix-resultado" style="margin-top: 15px;"></div>
      </div>
    `;
    document.body.appendChild(container);

    // Expor funções globais
    window.pixInjetor = {
      gerar: async function() {
        const valor = document.getElementById('pix-valor').value;
        const cpf = document.getElementById('pix-cpf').value;
        const nome = document.getElementById('pix-nome').value;
        const resultado = document.getElementById('pix-resultado');

        if (!valor || valor <= 0) {
          resultado.innerHTML = '<div style="color: red; font-size: 12px;">❌ Valor inválido</div>';
          return;
        }

        resultado.innerHTML = '<div style="color: #667eea; font-size: 12px;">⏳ Gerando...</div>';

        try {
          const res = await fetch('/api/pix.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              amountCents: Math.round(valor * 100),
              cpf,
              nome,
              email: 'cliente@example.com',
              phone: '11999999999'
            })
          });

          const data = await res.json();

          if (data.ok) {
            resultado.innerHTML = `
              <div>
                <div style="color: green; font-weight: 600; margin-bottom: 10px;">✓ PIX Gerado!</div>
                <img src="${data.qr_image}" alt="QR Code">
                <div style="background: #f5f5f5; padding: 10px; border-radius: 6px; margin-bottom: 10px;">
                  <small style="color: #666; display: block; margin-bottom: 5px; font-weight: 500;">Copia e Cola:</small>
                  <textarea readonly onclick="this.select()" style="height: 80px; font-size: 11px; font-family: monospace;">${data.copy_and_paste}</textarea>
                  <button onclick="navigator.clipboard.writeText('${data.copy_and_paste}').then(() => alert('✓ Copiado!'))">📋 Copiar Código</button>
                </div>
                <small style="color: #999; display: block;">Expira: ${new Date(data.expiration_date).toLocaleString('pt-BR')}</small>
              </div>
            `;
          } else {
            resultado.innerHTML = `<div style="color: red; font-size: 12px;">❌ ${data.error}</div>`;
          }
        } catch (err) {
          resultado.innerHTML = `<div style="color: red; font-size: 12px;">❌ Erro: ${err.message}</div>`;
        }
      }
    };

    console.log('✓ Widget PIX carregado!');
  }
})();
