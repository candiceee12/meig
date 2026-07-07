<?php
declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response(405, ['ok' => false, 'error' => 'Método não permitido.']);
}

$cnpj = only_digits((string)($_GET['cnpj'] ?? ''));

if (strlen($cnpj) !== 14) {
    json_response(400, ['ok' => false, 'error' => 'CNPJ inválido — informe 14 dígitos.']);
}

// Consultar API da Receita Federal
$url = 'https://www.sintegra.gov.br/Cte/CEP.asp';
[$status, $body] = request_json('https://brasilapi.com.br/api/cnpj/v1/' . $cnpj, 'GET');

if ($body === false || $status < 200 || $status >= 300) {
    // Fallback: retornar dados básicos com aviso
    json_response(200, [
        'ok' => true,
        'data' => [
            'cnpj' => $cnpj,
            'razao_social' => 'Empresa',
            'endereco' => [],
        ],
        'warning' => 'Serviço de consulta temporariamente indisponível.'
    ]);
}

$response = json_decode((string)$body, true);
if (!is_array($response)) {
    json_response(200, [
        'ok' => true,
        'data' => [
            'cnpj' => $cnpj,
            'razao_social' => 'Empresa',
            'endereco' => [],
        ],
        'warning' => 'Serviço de consulta temporariamente indisponível.'
    ]);
}

// Normalizar resposta da API
json_response(200, [
    'ok' => true,
    'data' => [
        'cnpj' => $cnpj,
        'razao_social' => $response['nome'] ?? $response['razao_social'] ?? 'Empresa',
        'endereco' => [
            'logradouro' => $response['logradouro'] ?? '',
            'numero' => $response['numero'] ?? '',
            'complemento' => $response['complemento'] ?? '',
            'bairro' => $response['bairro'] ?? '',
            'municipio' => $response['municipio'] ?? '',
            'uf' => $response['uf'] ?? '',
            'cep' => $response['cep'] ?? '',
        ]
    ]
]);
