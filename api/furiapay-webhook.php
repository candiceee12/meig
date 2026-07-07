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

// Log da notificação recebida
error_log('FuriaPay Webhook: ' . json_encode($input, JSON_UNESCAPED_UNICODE));

// Validar estrutura básica
$transactionId = $input['id'] ?? null;
$status = $input['status'] ?? null;

if (!$transactionId || !$status) {
    json_response(400, ['ok' => false, 'error' => 'Dados incompletos.']);
}

// Mapear status da FuriaPay
$statusMap = [
    'PENDING' => 'pending',
    'PAID' => 'completed',
    'REFUNDED' => 'refunded',
    'FAILED' => 'failed',
    'REFUSED' => 'refused',
    'CHARGEBACK' => 'chargeback',
    'PRECHARGEBACK' => 'prechargeback',
    'EXPIRED' => 'expired',
    'ERROR' => 'error'
];

$mappedStatus = $statusMap[$status] ?? 'unknown';

// Aqui você pode:
// 1. Atualizar o banco de dados com o novo status
// 2. Enviar email de confirmação
// 3. Disparar outros eventos
// 4. Atualizar o frontend via WebSocket/Server-Sent Events

// Exemplo de persistência (adaptado para sua arquitetura):
// $db->update('payments', [
//     'status' => $mappedStatus,
//     'updated_at' => date('Y-m-d H:i:s'),
//     'furiapay_response' => json_encode($input)
// ], ['transaction_id' => $transactionId]);

// Responder com sucesso
json_response(200, [
    'ok' => true,
    'transaction_id' => $transactionId,
    'status' => $mappedStatus,
    'message' => 'Webhook processado com sucesso.'
]);
