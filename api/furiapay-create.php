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

// Validações
$amount = (float)($input['amount'] ?? 0);
$paymentMethod = trim((string)($input['payment_method'] ?? ''));
$cpf = only_digits((string)($input['cpf'] ?? ''));
$name = trim((string)($input['name'] ?? ''));
$email = trim((string)($input['email'] ?? ''));
$phone = trim((string)($input['phone'] ?? ''));

if ($amount < 1) {
    json_response(400, ['ok' => false, 'error' => 'Valor inválido.']);
}

if (!in_array($paymentMethod, ['pix', 'credit_card', 'boleto'], true)) {
    json_response(400, ['ok' => false, 'error' => 'Método de pagamento inválido.']);
}

if (!is_valid_cpf($cpf)) {
    json_response(400, ['ok' => false, 'error' => 'CPF inválido.']);
}

if (strlen($name) < 3) {
    json_response(400, ['ok' => false, 'error' => 'Nome inválido.']);
}

// Credenciais da FuriaPay
$publicKey = secret('furiapay_public_key');
$secretKey = secret('furiapay_secret_key');

// Basic Auth
$auth = base64_encode($publicKey . ':' . $secretKey);

// Preparar payload base
$payload = [
    'amount' => $amount,
    'payment_method' => $paymentMethod,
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
            'title' => $input['item_title'] ?? 'Pagamento',
            'unit_price' => $amount,
            'quantity' => 1,
            'tangible' => false
        ]
    ],
    'metadata' => json_encode([
        'provider' => 'site-public_html',
        'timestamp' => time()
    ])
];

// Configurações específicas por método de pagamento
switch ($paymentMethod) {
    case 'pix':
        $payload['pix'] = [
            'expires_in_days' => (int)($input['pix_expires_in_days'] ?? 1)
        ];
        break;

    case 'boleto':
        $payload['boleto'] = [
            'expires_in_days' => (int)($input['boleto_expires_in_days'] ?? 7)
        ];
        break;

    case 'credit_card':
        if (!isset($input['card'])) {
            json_response(400, ['ok' => false, 'error' => 'Dados do cartão obrigatórios.']);
        }

        $card = $input['card'];
        $payload['card'] = [
            'number' => only_digits((string)($card['number'] ?? '')),
            'holder_name' => strtoupper(trim((string)($card['holder_name'] ?? ''))),
            'expiration_month' => (int)($card['expiration_month'] ?? 0),
            'expiration_year' => (int)($card['expiration_year'] ?? 0),
            'cvv' => only_digits((string)($card['cvv'] ?? ''))
        ];

        $payload['installments'] = (int)($input['installments'] ?? 1);
        break;
}

// Fazer requisição para FuriaPay
$url = 'https://api.furiapayapp.com/v1/payment-transaction/create';

[$status, $body] = request_json($url, 'POST', $payload, [
    'Authorization: Basic ' . $auth
]);

if ($body === false || $status < 200 || $status >= 300) {
    error_log("FuriaPay Error ($status): " . ($body ?: 'No response'));
    json_response($status >= 400 ? $status : 502, [
        'ok' => false,
        'error' => "Falha ao criar transação ({$status})."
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

// Montar resposta conforme o método de pagamento
$result = [
    'ok' => true,
    'transaction_id' => $data['id'] ?? null,
    'status' => $data['status'] ?? 'PENDING',
    'amount' => $data['amount'] ?? $amount,
    'payment_method' => $paymentMethod
];

// Dados específicos por método
if ($paymentMethod === 'pix' && isset($data['pix'][0])) {
    $pix = $data['pix'][0];
    $result['pix_code'] = $pix['qr_code'] ?? null;
    $result['pix_url'] = $pix['url'] ?? null;
    $result['pix_expiration'] = $pix['expiration_date'] ?? null;
} elseif ($paymentMethod === 'boleto' && isset($data['boleto'][0])) {
    $boleto = $data['boleto'][0];
    $result['boleto_expires_in_days'] = $boleto['expires_in_days'] ?? null;
}

json_response(200, $result);
