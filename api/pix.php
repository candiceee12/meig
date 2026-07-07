<?php
declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, ['ok' => false, 'error' => 'Método não permitido.']);
}

$input = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($input)) {
    json_response(400, ['ok' => false, 'error' => 'Entrada inválida.']);
}

// Suporta ambos os formatos: dados no root ou dentro de "data"
$data = $input['data'] ?? $input;

// Extrai dados do input (compatível com o formato enviado pelo cliente)
// Suporta "amountCents" (novo) e "amount" em reais (fallback)
$amountCents = (int)($data['amountCents'] ?? 0);
if ($amountCents === 0) {
    $amountCents = (int)(((float)($data['amount'] ?? 0)) * 100);
}

$cpf = only_digits((string)($data['cpf'] ?? ''));
$name = trim((string)($data['nome'] ?? $data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));

// Converte centavos para reais
$amount = $amountCents / 100;

// Validações
if ($amount < 0.01) {
    json_response(400, ['ok' => false, 'error' => 'Valor inválido.']);
}

if (!is_valid_cpf($cpf)) {
    json_response(400, ['ok' => false, 'error' => 'CPF inválido.']);
}

if (strlen($name) < 3) {
    json_response(400, ['ok' => false, 'error' => 'Nome inválido.']);
}

// Define valores padrão se vazios
if (!$email) {
    $email = 'cliente@example.com';
}
if (!$phone) {
    $phone = '11999999999';
}

// Credenciais da FuriaPay
$publicKey = secret('furiapay_public_key');
$secretKey = secret('furiapay_secret_key');

// Basic Auth
$auth = base64_encode($publicKey . ':' . $secretKey);

// Preparar payload para PIX
$payload = [
    'amount' => $amount,
    'payment_method' => 'pix',
    'postback_url' => $_SERVER['REQUEST_SCHEME'] . '://' . $_SERVER['HTTP_HOST'] . '/api/furiapay-webhook',
    'customer' => [
        'name' => sanitize_name($name),
        'email' => $email,
        'document' => [
            'number' => $cpf,
            'type' => 'cpf'
        ],
        'phone' => $phone
    ],
    'items' => [
        [
            'title' => 'Pagamento DAS',
            'unit_price' => $amount,
            'quantity' => 1,
            'tangible' => false
        ]
    ],
    'metadata' => json_encode([
        'provider' => 'site-public_html',
        'timestamp' => time()
    ]),
    'pix' => [
        'expires_in_days' => 1
    ]
];

// Fazer requisição para FuriaPay
$url = 'https://api.furiapayapp.com/v1/payment-transaction/create';

[$status, $body] = request_json($url, 'POST', $payload, [
    'Authorization: Basic ' . $auth
]);

if ($body === false || $status < 200 || $status >= 300) {
    error_log("FuriaPay Error ($status): " . ($body ?: 'No response'));
    json_response($status >= 400 ? $status : 502, [
        'ok' => false,
        'error' => "Falha ao gerar PIX ({$status})."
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
    json_response(502, ['ok' => false, 'error' => 'Dados inválidos na resposta.']);
}

// Extrair dados de PIX
$pixData = $data['pix'][0] ?? null;
if (!is_array($pixData)) {
    error_log("FuriaPay Missing PIX Data: " . json_encode($data));
    json_response(502, ['ok' => false, 'error' => 'Dados de PIX não disponíveis.']);
}

// Gerar imagem QR code a partir do código PIX
$qrCode = $pixData['qr_code'] ?? null;
$qrImage = null;

if ($qrCode) {
    // Usar API do Google Charts para gerar QR code
    // É confiável e não requer dependências extras
    $qrImage = 'https://chart.googleapis.com/chart?chs=300x300&chd=D_' . urlencode(base64_encode($qrCode)) . '&cht=qr&choe=UTF-8';
}

// Montar resposta para o cliente
$result = [
    'ok' => true,
    'transaction_id' => $data['id'] ?? null,
    'status' => $data['status'] ?? 'PENDING',
    'amount' => number_format($amount, 2, '.', ''),
    'qr_code' => $qrCode,
    'qr_image' => $qrImage,
    'qr_code_url' => $pixData['url'] ?? null,
    'copy_and_paste' => $qrCode,
    'expiration_date' => $pixData['expiration_date'] ?? null,
    'expires_in_days' => $pixData['expires_in_days'] ?? 1
];

json_response(200, $result);
