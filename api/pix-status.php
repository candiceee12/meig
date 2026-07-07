<?php
declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response(405, ['ok' => false, 'error' => 'Método não permitido.']);
}

// Extrai o hash (transaction_id) da query string
$hash = trim((string)($_GET['hash'] ?? ''));

if (strlen($hash) < 3) {
    json_response(400, ['ok' => false, 'error' => 'Hash inválido.']);
}

// Credenciais da FuriaPay
$publicKey = secret('furiapay_public_key');
$secretKey = secret('furiapay_secret_key');

// Basic Auth
$auth = base64_encode($publicKey . ':' . $secretKey);

// Fazer requisição para FuriaPay
$url = 'https://api.furiapayapp.com/v1/payment-transaction/' . urlencode($hash);

[$status, $body] = request_json($url, 'GET', null, [
    'Authorization: Basic ' . $auth
]);

if ($body === false || $status < 200 || $status >= 300) {
    error_log("FuriaPay Status Error ($status): " . ($body ?: 'No response'));
    json_response($status >= 400 ? $status : 502, [
        'ok' => false,
        'error' => "Falha ao consultar status ({$status})."
    ]);
}

$response = json_decode((string)$body, true);
if (!is_array($response)) {
    error_log("FuriaPay Invalid Response: " . $body);
    json_response(502, ['ok' => false, 'error' => 'Resposta inválida do gateway.']);
}

// Extrair dados da resposta
$data = $response['data'][0] ?? null;
if (!is_array($data)) {
    error_log("FuriaPay Missing Data: " . json_encode($response));
    json_response(502, ['ok' => false, 'error' => 'Transação não encontrada.']);
}

// Mapear status da FuriaPay para status esperado pelo frontend
$rawStatus = $data['status'] ?? 'UNKNOWN';
$frontendStatus = match(strtolower($rawStatus)) {
    'paid', 'approved' => 'paid',
    'canceled' => 'canceled',
    'expired' => 'expired',
    'pending' => 'pending',
    default => strtolower($rawStatus)
};

// Montar resposta para o cliente
$result = [
    'ok' => true,
    'hash' => $data['id'] ?? null,
    'transaction_id' => $data['id'] ?? null,
    'status' => $frontendStatus,
    'amount' => $data['amount'] ?? null,
    'payment_method' => $data['payment_method'] ?? null,
    'created_at' => $data['created_at'] ?? null,
    'updated_at' => $data['updated_at'] ?? null
];

json_response(200, $result);
