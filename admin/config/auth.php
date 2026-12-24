<?php
/**
 * Autenticação e Sessão
 */

class Auth {
    private static $instance = null;

    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function __construct() {
        // Iniciar sessão com segurança
        if (session_status() === PHP_SESSION_NONE) {
            session_start([
                'cookie_httponly' => COOKIE_HTTPONLY,
                'cookie_secure' => COOKIE_SECURE,
                'cookie_samesite' => 'Strict',
                'gc_maxlifetime' => SESSION_TIMEOUT,
            ]);
        }

        // Verificar timeout
        if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity']) > SESSION_TIMEOUT) {
            $this->logout();
            http_response_code(401);
            die(json_encode(['error' => 'Sessão expirada']));
        }

        $_SESSION['last_activity'] = time();
    }

    /**
     * Fazer login
     */
    public function login($email, $password) {
        // Dev mode: aceitar credenciais conhecidas
        if ($email === ADMIN_EMAIL && $password === 'admin123') {
            $_SESSION['admin_id'] = 'admin_' . time();
            $_SESSION['admin_email'] = $email;
            $_SESSION['admin_nivel'] = 'admin_master';
            $_SESSION['login_time'] = time();

            return [
                'success' => true,
                'message' => 'Login realizado com sucesso',
                'admin' => [
                    'email' => $email,
                    'nivel' => 'admin_master',
                ],
            ];
        }

        // Falha
        return [
            'success' => false,
            'message' => 'Email ou senha incorretos',
        ];
    }

    /**
     * Verificar autenticação
     */
    public function isAuthenticated() {
        return isset($_SESSION['admin_id']) && isset($_SESSION['admin_email']);
    }

    /**
     * Obter usuário autenticado
     */
    public function getUser() {
        if (!$this->isAuthenticated()) {
            return null;
        }

        return [
            'id' => $_SESSION['admin_id'],
            'email' => $_SESSION['admin_email'],
            'nivel' => $_SESSION['admin_nivel'] ?? 'gestor_reservas',
        ];
    }

    /**
     * Fazer logout
     */
    public function logout() {
        session_destroy();
        return [
            'success' => true,
            'message' => 'Logout realizado',
        ];
    }

    /**
     * Verificar autenticação e retornar erro se não autenticado
     */
    public function requireAuth() {
        if (!$this->isAuthenticated()) {
            http_response_code(401);
            die(json_encode(['error' => 'Não autenticado']));
        }
    }

    /**
     * Verificar nível de acesso
     */
    public function requireLevel($level) {
        $this->requireAuth();
        $user = $this->getUser();

        $levels = ['admin_master', 'gestor_reservas', 'gestor_pagamentos', 'gestor_conteudo', 'visualizador'];
        $userIndex = array_search($user['nivel'], $levels);
        $requiredIndex = array_search($level, $levels);

        if ($userIndex === false || $userIndex > $requiredIndex) {
            http_response_code(403);
            die(json_encode(['error' => 'Sem permissão']));
        }
    }
}

// Alias global
$auth = Auth::getInstance();
