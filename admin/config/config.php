<?php
/**
 * Configuração da Aplicação Admin - Famba Tours
 */

// Carregar variáveis do .env
function loadEnv($path) {
    if (!file_exists($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Pular comentários
        if (strpos(trim($line), '#') === 0) {
            continue;
        }

        if (strpos($line, '=') === false) {
            continue;
        }

        list($key, $value) = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);

        // Remover aspas
        if (in_array($value[0] ?? '', ['"', "'"])) {
            $value = substr($value, 1, -1);
        }

        putenv("{$key}={$value}");
        $_ENV[$key] = $value;
    }
}

// Carregar arquivo .env
loadEnv(dirname(dirname(__FILE__)) . '/.env');

// Environment
define('ENV', getenv('APP_ENV') ?: 'development');
define('DEBUG', ENV === 'development');

// Diretórios
define('APP_PATH', dirname(dirname(__FILE__)));
define('CONFIG_PATH', APP_PATH . '/config');
define('CONTROLLERS_PATH', APP_PATH . '/controllers');
define('MODELS_PATH', APP_PATH . '/models');
define('VIEWS_PATH', APP_PATH . '/views');
define('PUBLIC_PATH', APP_PATH . '/public');

// URLs
define('BASE_URL', getenv('BASE_URL') ?: 'http://localhost:8000');
define('WEBSITE_URL', 'http://localhost:3001');

// Firebase
define('FIREBASE_PROJECT_ID', getenv('FIREBASE_PROJECT_ID') ?: 'famba-tours');
define('FIREBASE_API_KEY', getenv('FIREBASE_API_KEY') ?: '');
define('FIREBASE_DATABASE_URL', getenv('FIREBASE_DATABASE_URL') ?: '');

// Sessão
define('SESSION_TIMEOUT', 3600); // 1 hora
define('COOKIE_PATH', '/');
define('COOKIE_DOMAIN', getenv('COOKIE_DOMAIN') ?: 'localhost');
define('COOKIE_SECURE', ENV === 'production');
define('COOKIE_HTTPONLY', true);

// Admin credenciais (dev)
define('ADMIN_EMAIL', 'admin@fambatours.com');
define('ADMIN_PASSWORD', password_hash('admin123', PASSWORD_BCRYPT));

// Error handling
if (DEBUG) {
    error_reporting(E_ALL);
    ini_set('display_errors', '0'); // Suprimir display de PHP errors
    ini_set('log_errors', '1');
} else {
    error_reporting(E_ALL);
    ini_set('display_errors', '0');
}

// Headers segurança
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');

// CORS para React
header('Access-Control-Allow-Origin: ' . WEBSITE_URL);
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Timezone
date_default_timezone_set('Africa/Maputo');
