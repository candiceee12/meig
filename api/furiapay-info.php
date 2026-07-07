<?php
declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response(405, ['ok' => false, 'error' => 'Método não permitido.']);
}

$transactionId = trim((string)($_GET['id'] ?? ''));

if ($transactionId === '') {
    json_response(400, ['ok' => false, 'error' => 'ID da transação obrigatório.']);
}

// Credenciais da FuriaPay
$publicKey = secret('furiapay_public_key');
$secretKey = secret('furiapay_secret_key');

// Basic Auth
$auth = base64_encode($publicKey . ':' . $secretKey);

// Fazer requisição para FuriaPay
$url = 'https://api.furiapayapp.com/v1/payment-transaction/info/' . urlencode($transactionId);

[$status, $body] = request_json($url, 'GET', null, [
    'Authorization: Basic ' . $auth
]);

if ($body === false || $status < 200 || $status >= 300) {
    error_log("FuriaPay Error ($status): " . ($body ?: 'No response'));
    json_response($status >= 400 ? $status : 502, [
        'ok' => false,
        'error' => "Falha ao buscar transação ({$status})."
    ]);
}

$response = json_decode((string)$body, true);
if (!is_array($response)) {
    error_log("FuriaPay Invalid Response: " . $body);
    json_response(502, ['ok' => false, 'error' => 'Resposta inválida do gateway.']);
}

json_response(200, [
    'ok' => true,
    'data' => $response
]);
