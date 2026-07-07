import { useState } from 'react';

export function PIXGenerator() {
  const [loading, setLoading] = useState(false);
  const [pix, setPix] = useState(null);
  const [error, setError] = useState(null);

  async function gerarPix(amountCents, cpf, nome) {
    setLoading(true);
    setError(null);
    setPix(null);

    try {
      const res = await fetch('/api/pix.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amountCents, cpf, nome })
      });

      const data = await res.json();

      if (data.ok) {
        setPix(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Erro ao gerar PIX: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={() => gerarPix(7534, '87533084179', 'Igor Juan Peixoto')}
        disabled={loading}
      >
        {loading ? 'Gerando...' : 'Gerar PIX'}
      </button>

      {error && <div style={{ color: 'red' }}>{error}</div>}

      {pix && (
        <div>
          <h2>PIX Gerado!</h2>

          {/* Renderizar a imagem QR code */}
          {pix.qr_image && (
            <img
              src={pix.qr_image}
              alt="QR Code PIX"
              style={{ maxWidth: '300px', border: '1px solid #ccc', padding: '10px' }}
            />
          )}

          {/* Código para copiar e colar */}
          <div style={{ marginTop: '20px' }}>
            <label>Copia e Cola:</label>
            <textarea
              value={pix.copy_and_paste}
              readOnly
              style={{ width: '100%', height: '100px' }}
            />
            <button onClick={() => navigator.clipboard.writeText(pix.copy_and_paste)}>
              Copiar Código
            </button>
          </div>

          {/* Informações adicionais */}
          <p><strong>ID:</strong> {pix.transaction_id}</p>
          <p><strong>Valor:</strong> R$ {pix.amount}</p>
          <p><strong>Status:</strong> {pix.status}</p>
          <p><strong>Expira em:</strong> {new Date(pix.expiration_date).toLocaleString('pt-BR')}</p>
        </div>
      )}
    </div>
  );
}
