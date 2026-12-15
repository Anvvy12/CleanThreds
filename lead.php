<?php
// Заявка «Замовити дзвінок» → менеджеру в Telegram. Для хостингу з PHP (Namecheap, cPanel).
// Форма робить POST lead.php з JSON: { name, phone, lang, source, page }.
//
// Токен бота НЕ зберігається тут. Він лежить у файлі telegram-config.php
// на рівень вище за public_html (туди немає доступу з інтернету):
//   /home/<користувач>/telegram-config.php   ← шаблон: telegram-config.example.php у корені репозиторію
//   /home/<користувач>/public_html/lead.php  ← цей файл

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['error' => 'Method not allowed']);

$configFile = dirname(__DIR__) . '/telegram-config.php';
$config = is_file($configFile) ? require $configFile : [];
$token = $config['bot_token'] ?? getenv('TELEGRAM_BOT_TOKEN');
$chatId = $config['chat_id'] ?? getenv('TELEGRAM_CHAT_ID');
if (!$token || !$chatId) reply(500, ['error' => 'Not configured']);

$raw = file_get_contents('php://input', false, null, 0, 10000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) reply(400, ['error' => 'Bad request']);

$cut = fn($v, int $n) => function_exists('mb_substr')
    ? mb_substr(trim((string) ($v ?? '')), 0, $n)
    : trim(substr((string) ($v ?? ''), 0, $n * 2));
$digits = preg_replace('/\D/', '', (string) ($data['phone'] ?? ''));
if (!preg_match('/^380\d{9}$/', $digits)) reply(400, ['error' => 'Invalid phone']);

$time = (new DateTime('now', new DateTimeZone('Europe/Kyiv')))->format('d.m.Y, H:i:s');
$text = implode("\n", [
    'Нова заявка з сайту',
    'Час: ' . $time,
    'Імʼя: ' . ($cut($data['name'] ?? '', 80) ?: '—'),
    'Телефон: +' . $digits,
    'Мова: ' . $cut($data['lang'] ?? '', 5) . ', кнопка: ' . $cut($data['source'] ?? '', 40),
    'Сторінка: ' . $cut($data['page'] ?? '', 200),
]);

$payload = json_encode(['chat_id' => $chatId, 'text' => $text], JSON_UNESCAPED_UNICODE);
$url = 'https://api.telegram.org/bot' . $token . '/sendMessage';

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
    ]);
    $response = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);
} else {
    $response = @file_get_contents($url, false, stream_context_create(['http' => [
        'method' => 'POST',
        'header' => 'Content-Type: application/json',
        'content' => $payload,
        'timeout' => 10,
        'ignore_errors' => true,
    ]]));
    $status = preg_match('/\s(\d{3})\s/', $http_response_header[0] ?? '', $m) ? (int) $m[1] : 0;
    $curlError = '';
}

if ($response === false || $status !== 200) {
    error_log('Telegram error: ' . $status . ' ' . ($curlError ?: $response));
    reply(502, ['error' => 'Telegram error']);
}
reply(200, ['ok' => true]);
