<?php
declare(strict_types=1);

/**
 * _bootstrap.php
 * ------------------------------------------------------------------
 * Carrega TODAS as credenciais (tokens, api-keys, hashes) a partir de
 * um arquivo de segredos que fica FORA do public_html, e reúne as
 * funções compartilhadas pelos endpoints.
 *
 * Este arquivo NUNCA deve ser chamado direto pelo navegador.
 * Os endpoints fazem: require __DIR__ . '/_bootstrap.php';
 * ------------------------------------------------------------------
 */

// Impede acesso direto via navegador (só pode ser incluído por outro PHP).
if (!defined('APP_BOOTSTRAP')) {
    define('APP_BOOTSTRAP', true);
}
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === realpath(__FILE__)) {
    http_response_code(403);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => false, 'error' => 'Acesso negado.'], JSON_UNESCAPED_UNICODE);
    exit;
}

// Nunca exibir erros/paths/stack traces ao cliente (anti information-disclosure).
// Em caso de erro, registra no log do servidor, não na resposta HTTP.
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

/* =================================================================
 *  CARREGAMENTO DE SEGREDOS
 *  Prioridade:
 *   1) Variáveis de ambiente (mais seguro em hospedagens modernas)
 *   2) Arquivo secrets.php localizado FORA do public_html
 * ================================================================= */

function load_secrets(): array
{
    // 1) Variáveis de ambiente (se existirem, têm prioridade)
    $fromEnv = array_filter([
        'furiapay_public_key'  => getenv('FURIAPAY_PUBLIC_KEY') ?: null,
        'furiapay_secret_key'  => getenv('FURIAPAY_SECRET_KEY') ?: null,
    ], static fn ($v) => $v !== null);

    // 2) Arquivo de segredos fora do web root.
    //    São testados vários caminhos para funcionar em qualquer hospedagem.
    $docRoot   = $_SERVER['DOCUMENT_ROOT'] ?? '';
    $candidates = array_filter([
        getenv('APP_SECRETS_FILE') ?: null,                 // caminho explícito (recomendado)
        $docRoot !== '' ? dirname($docRoot) . '/private/secrets.php' : null, // irmão do public_html
        __DIR__ . '/../../private/secrets.php',              // dois níveis acima de /api
        __DIR__ . '/../private/secrets.php',                 // fallback dentro do site (protegido por .htaccess)
    ]);

    $fromFile = [];
    foreach ($candidates as $path) {
        if (is_string($path) && $path !== '' && is_file($path)) {
            /** @var mixed $loaded */
            $loaded = require $path;
            if (is_array($loaded)) {
                $fromFile = $loaded;
                break;
            }
        }
    }

    // Env sobrescreve o arquivo.
    return array_merge($fromFile, $fromEnv);
}

/**
 * Devolve um segredo obrigatório. Se faltar, derruba a requisição com 500
 * sem vazar nada para o cliente.
 */
function secret(string $key): string
{
    static $secrets = null;
    if ($secrets === null) {
        $secrets = load_secrets();
    }
    $value = $secrets[$key] ?? '';
    if (!is_string($value) || $value === '') {
        http_response_code(500);
        echo json_encode(
            ['ok' => false, 'error' => 'Configuração do servidor indisponível.'],
            JSON_UNESCAPED_UNICODE
        );
        // Log interno (não vai para o cliente).
        error_log("[bootstrap] Segredo ausente ou vazio: {$key}");
        exit;
    }
    return $value;
}

/* =================================================================
 *  FUNÇÕES COMPARTILHADAS
 * ================================================================= */

function json_response(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function only_digits(string $value): string
{
    return preg_replace('/\D+/', '', $value) ?? '';
}

function is_valid_cpf(string $cpf): bool
{
    $d = only_digits($cpf);
    if (strlen($d) !== 11 || preg_match('/^(\d)\1{10}$/', $d)) {
        return false;
    }

    $calc = static function (int $len) use ($d): int {
        $sum = 0;
        for ($i = 0; $i < $len; $i++) {
            $sum += (int)$d[$i] * ($len + 1 - $i);
        }
        $r = ($sum * 10) % 11;
        return $r === 10 ? 0 : $r;
    };

    return $calc(9) === (int)$d[9] && $calc(10) === (int)$d[10];
}

function sanitize_name(string $raw): string
{
    $name = preg_replace('/^[\d.\-\/\s]+/u', '', $raw) ?? '';
    $name = preg_replace("/[^\p{L}\s'-]/u", ' ', $name) ?? '';
    $name = trim(preg_replace('/\s+/u', ' ', $name) ?? '');
    if ($name === '') {
        $name = 'Contribuinte';
    }
    return function_exists('mb_substr') ? mb_substr($name, 0, 80, 'UTF-8') : substr($name, 0, 80);
}

/**
 * Faz uma requisição HTTP e devolve [status, body].
 * Aceita headers extras (ex.: api-key) sem nunca expô-los ao cliente.
 *
 * @param array<int,string> $extraHeaders
 * @return array{0:int,1:string|false}
 */
function request_json(string $url, string $method = 'GET', ?array $payload = null, array $extraHeaders = []): array
{
    $status = 0;
    $body = false;
    $headers = array_merge(['Accept: application/json'], $extraHeaders);
    $bodyJson = $payload === null ? null : json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    if ($bodyJson !== null) {
        $headers[] = 'Content-Type: application/json';
    }

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        $options = [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 25,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_CUSTOMREQUEST => $method,
        ];
        if ($bodyJson !== null) {
            $options[CURLOPT_POSTFIELDS] = $bodyJson;
        }
        curl_setopt_array($ch, $options);
        $body = curl_exec($ch);
        $status = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);
    } else {
        $context = stream_context_create([
            'http' => [
                'method' => $method,
                'timeout' => 25,
                'ignore_errors' => true,
                'header' => implode("\r\n", $headers) . "\r\n",
                'content' => $bodyJson ?? '',
            ],
        ]);
        $body = @file_get_contents($url, false, $context);
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $matches)) {
            $status = (int)$matches[1];
        }
    }

    return [$status, $body];
}

/** @return string|null */
function path_value(array $data, array $path)
{
    $current = $data;
    foreach ($path as $key) {
        if (!is_array($current) || !array_key_exists($key, $current)) {
            return null;
        }
        $current = $current[$key];
    }
    return is_scalar($current) ? (string)$current : null;
}

function first_path_value(array $data, array $paths): ?string
{
    foreach ($paths as $path) {
        $value = path_value($data, $path);
        if ($value !== null && $value !== '') {
            return $value;
        }
    }
    return null;
}
