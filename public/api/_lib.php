<?php
// Настройки и JSON-ответы для обработчика форм сайта на PHP 7.4+.

declare(strict_types=1);

define('LM_ROOT', dirname(__DIR__));
define('LM_PRIVATE', LM_ROOT . '/private');

if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) {
    http_response_code(404);
    exit;
}

function lm_private_path(string $name): string
{
    return LM_PRIVATE . '/' . $name;
}

/** JSON-ответ и завершение скрипта. */
function lm_json($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function lm_error(string $message, int $status = 400): void
{
    lm_json(['ok' => false, 'error' => $message], $status);
}

/** @return mixed */
function lm_read_json(string $path, $default = null)
{
    if (!is_file($path)) {
        return $default;
    }
    $data = json_decode((string) file_get_contents($path), true);
    return $data === null ? $default : $data;
}

/** Тело запроса в JSON. @return array<string, mixed> */
function lm_request_json(int $maxBytes = 4194304): array
{
    $raw = (string) file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if (strlen($raw) > $maxBytes) {
        lm_error('Слишком большой запрос', 413);
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        lm_error('Неверный формат запроса');
    }
    return $data;
}

/** Настройки сервера: токен Telegram-бота, чат для ответов форм, вебхук. @return array<string, string> */
function lm_settings(): array
{
    $settings = lm_read_json(lm_private_path('settings.json'), []);
    return [
        'telegramBotToken' => (string) ($settings['telegramBotToken'] ?? ''),
        'telegramChatId' => (string) ($settings['telegramChatId'] ?? ''),
        'webhookUrl' => (string) ($settings['webhookUrl'] ?? ''),
        // Отдельный вебхук для диагностики: ответы уходят в формате Tilda (Albato → Google Sheets → BotHelp)
        'diagnosticWebhookUrl' => (string) ($settings['diagnosticWebhookUrl'] ?? ''),
    ];
}
