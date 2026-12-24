<?php
/**
 * Ponto de entrada da aplicação Admin
 */

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/mock-data.php';
require_once __DIR__ . '/config/auth.php';
require_once __DIR__ . '/config/firebase.php';

// Roteador simples
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = str_replace('/admin', '', $uri);
$method = $_SERVER['REQUEST_METHOD'];

// API endpoints
if (strpos($uri, '/api/') === 0) {
    header('Content-Type: application/json');
    
    $path = substr($uri, 5); // Remove '/api/'
    $parts = explode('/', trim($path, '/'));
    
    if (empty($parts[0])) {
        // GET /api/
        echo json_encode(['api' => 'Famba Tours Admin API v1']);
        exit;
    }

    $resource = $parts[0];
    $action = $parts[1] ?? null;
    $id = $parts[2] ?? null;

    // ===== SEED (dev only) =====
    if ($resource === 'seed' && ENV === 'development') {
        if ($method === 'POST') {
            $orcamentos = [
                [
                    'codigo' => 'ORC-2026-001',
                    'cliente' => 'João Silva',
                    'email' => 'joao@example.com',
                    'telefone' => '+258 84 123 4567',
                    'servico' => 'Experiência Ecológica',
                    'descricao' => 'Passeio na floresta de mangais',
                    'pessoas' => 4,
                    'dias' => 1,
                    'dataInicio' => '2026-01-15',
                    'dataFim' => '2026-01-15',
                    'precoUnitario' => 150.00,
                    'total' => 600.00,
                    'status' => 'rascunho',
                    'validoAte' => '2026-01-20',
                ],
                [
                    'codigo' => 'ORC-2026-002',
                    'cliente' => 'Maria Santos',
                    'email' => 'maria@example.com',
                    'telefone' => '+258 82 987 6543',
                    'servico' => 'Passeio Cultural',
                    'descricao' => 'Exploração histórica de Inhambane',
                    'pessoas' => 2,
                    'dias' => 2,
                    'dataInicio' => '2026-01-20',
                    'dataFim' => '2026-01-21',
                    'precoUnitario' => 200.00,
                    'total' => 800.00,
                    'status' => 'enviado',
                    'validoAte' => '2026-01-25',
                ],
                [
                    'codigo' => 'ORC-2026-003',
                    'cliente' => 'Pedro Oliveira',
                    'email' => 'pedro@example.com',
                    'telefone' => '+258 85 555 1234',
                    'servico' => 'Praia de Tofo',
                    'descricao' => 'Dia de praia com atividades aquáticas',
                    'pessoas' => 6,
                    'dias' => 1,
                    'dataInicio' => '2026-02-01',
                    'dataFim' => '2026-02-01',
                    'precoUnitario' => 100.00,
                    'total' => 600.00,
                    'status' => 'aceito',
                    'validoAte' => '2026-01-31',
                ],
            ];

            $clientes = [
                [
                    'nome' => 'João Silva',
                    'email' => 'joao@example.com',
                    'telefone' => '+258 84 123 4567',
                    'pais' => 'Portugal',
                    'dataCadastro' => date('Y-m-d'),
                ],
                [
                    'nome' => 'Maria Santos',
                    'email' => 'maria@example.com',
                    'telefone' => '+258 82 987 6543',
                    'pais' => 'Brasil',
                    'dataCadastro' => date('Y-m-d'),
                ],
            ];

            $results = [
                'orcamentos' => [],
                'clientes' => [],
            ];

            foreach ($orcamentos as $orcamento) {
                $result = $firebase->createDocument('orcamentos', $orcamento);
                $results['orcamentos'][] = [
                    'codigo' => $orcamento['codigo'],
                    'success' => $result !== null,
                ];
            }

            foreach ($clientes as $cliente) {
                $result = $firebase->createDocument('clientes', $cliente);
                $results['clientes'][] = [
                    'nome' => $cliente['nome'],
                    'success' => $result !== null,
                ];
            }

            echo json_encode($results);
            exit;
        }
    }

    // ===== AUTENTICAÇÃO =====
    if ($resource === 'auth') {
        if ($action === 'login' && $method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $result = $auth->login($data['email'] ?? '', $data['password'] ?? '');
            echo json_encode($result);
            exit;
        }

        if ($action === 'logout' && $method === 'GET') {
            $result = $auth->logout();
            echo json_encode($result);
            exit;
        }

        if ($action === 'check' && $method === 'GET') {
            if ($auth->isAuthenticated()) {
                echo json_encode([
                    'authenticated' => true,
                    'user' => $auth->getUser(),
                ]);
            } else {
                http_response_code(401);
                echo json_encode(['authenticated' => false]);
            }
            exit;
        }
    }

    // Requer autenticação para todo o resto
    $auth->requireAuth();

    // ===== RESERVAS =====
    if ($resource === 'reservas') {
        if ($action === null && $method === 'GET') {
            // GET /api/reservas - Listar todas
            $reservas = $firebase->getCollection('reservas');
            echo json_encode($reservas);
            exit;
        }

        if ($id && $method === 'GET') {
            // GET /api/reservas/{id} - Detalhes
            $reserva = $firebase->getDocument('reservas', $id);
            echo json_encode($reserva);
            exit;
        }

        if ($method === 'POST') {
            // POST /api/reservas - Criar
            $data = json_decode(file_get_contents('php://input'), true);
            $reserva = $firebase->createDocument('reservas', $data);
            http_response_code(201);
            echo json_encode($reserva);
            exit;
        }

        if ($id && $method === 'PUT') {
            // PUT /api/reservas/{id} - Atualizar
            $data = json_decode(file_get_contents('php://input'), true);
            $reserva = $firebase->updateDocument('reservas', $id, $data);
            echo json_encode($reserva);
            exit;
        }

        if ($id && $method === 'DELETE') {
            // DELETE /api/reservas/{id} - Deletar
            $firebase->deleteDocument('reservas', $id);
            echo json_encode(['deleted' => true]);
            exit;
        }
    }

    // ===== ORÇAMENTOS =====
    if ($resource === 'orcamentos') {
        if ($action === null && $method === 'GET') {
            $orcamentos = $firebase->getCollection('orcamentos');
            echo json_encode($orcamentos);
            exit;
        }

        if ($id && $method === 'GET') {
            $orcamento = $firebase->getDocument('orcamentos', $id);
            echo json_encode($orcamento);
            exit;
        }

        if ($method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $orcamento = $firebase->createDocument('orcamentos', $data);
            http_response_code(201);
            echo json_encode($orcamento);
            exit;
        }

        if ($id && $method === 'PUT') {
            $data = json_decode(file_get_contents('php://input'), true);
            $orcamento = $firebase->updateDocument('orcamentos', $id, $data);
            echo json_encode($orcamento);
            exit;
        }

        if ($id && $method === 'DELETE') {
            $firebase->deleteDocument('orcamentos', $id);
            echo json_encode(['deleted' => true]);
            exit;
        }
    }

    // ===== CLIENTES =====
    if ($resource === 'clientes') {
        if ($action === null && $method === 'GET') {
            $clientes = $firebase->getCollection('clientes');
            echo json_encode($clientes);
            exit;
        }

        if ($id && $method === 'GET') {
            $cliente = $firebase->getDocument('clientes', $id);
            echo json_encode($cliente);
            exit;
        }

        if ($method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $cliente = $firebase->createDocument('clientes', $data);
            http_response_code(201);
            echo json_encode($cliente);
            exit;
        }

        if ($id && $method === 'PUT') {
            $data = json_decode(file_get_contents('php://input'), true);
            $cliente = $firebase->updateDocument('clientes', $id, $data);
            echo json_encode($cliente);
            exit;
        }
    }

    // ===== PAGAMENTOS =====
    if ($resource === 'pagamentos') {
        if ($action === null && $method === 'GET') {
            $pagamentos = $firebase->getCollection('pagamentos');
            echo json_encode($pagamentos);
            exit;
        }

        if ($method === 'POST') {
            $data = json_decode(file_get_contents('php://input'), true);
            $pagamento = $firebase->createDocument('pagamentos', $data);
            http_response_code(201);
            echo json_encode($pagamento);
            exit;
        }
    }

    // 404 API
    http_response_code(404);
    echo json_encode(['error' => 'Endpoint não encontrado']);
    exit;
}

// ===== PÁGINAS HTML =====

// Sem autenticação
if ($uri === '/' || $uri === '/login' || $uri === '') {
    if ($auth->isAuthenticated()) {
        header('Location: /admin/dashboard');
        exit;
    }
    include __DIR__ . '/views/login.php';
    exit;
}

// Com autenticação
$auth->requireAuth();

if ($uri === '/dashboard' || $uri === '') {
    include __DIR__ . '/views/dashboard.php';
    exit;
}

if ($uri === '/reservas') {
    include __DIR__ . '/views/reservas.php';
    exit;
}

if ($uri === '/orcamentos') {
    include __DIR__ . '/views/orcamentos.php';
    exit;
}

if ($uri === '/clientes') {
    include __DIR__ . '/views/clientes.php';
    exit;
}

if ($uri === '/pagamentos') {
    include __DIR__ . '/views/pagamentos.php';
    exit;
}

// 404
http_response_code(404);
echo '<h1>404 - Página não encontrada</h1>';
