<?php
/**
 * Dados mockados para desenvolvimento quando Firestore não está disponível
 */

class MockDataService {
    private static $orcamentos = [
        'orc_001' => [
            'id' => 'orc_001',
            'codigo' => 'ORC-2026-001',
            'cliente' => 'João Silva',
            'email' => 'joao@example.com',
            'telefone' => '+258 84 123 4567',
            'servico' => 'Experiência Ecológica',
            'descricao' => 'Passeio na floresta de mangais com guia especializado',
            'pessoas' => 4,
            'dias' => 1,
            'dataInicio' => '2026-01-15',
            'dataFim' => '2026-01-15',
            'precoUnitario' => 150.00,
            'total' => 600.00,
            'status' => 'rascunho',
            'validoAte' => '2026-01-20',
        ],
        'orc_002' => [
            'id' => 'orc_002',
            'codigo' => 'ORC-2026-002',
            'cliente' => 'Maria Santos',
            'email' => 'maria@example.com',
            'telefone' => '+258 82 987 6543',
            'servico' => 'Passeio Cultural',
            'descricao' => 'Exploração histórica de Inhambane com 2 dias',
            'pessoas' => 2,
            'dias' => 2,
            'dataInicio' => '2026-01-20',
            'dataFim' => '2026-01-21',
            'precoUnitario' => 200.00,
            'total' => 800.00,
            'status' => 'enviado',
            'validoAte' => '2026-01-25',
        ],
        'orc_003' => [
            'id' => 'orc_003',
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
        'orc_004' => [
            'id' => 'orc_004',
            'codigo' => 'ORC-2026-004',
            'cliente' => 'Ana Costa',
            'email' => 'ana@example.com',
            'telefone' => '+258 83 111 2222',
            'servico' => 'Tour Privado',
            'descricao' => 'Tour privado personalizado 3 dias',
            'pessoas' => 3,
            'dias' => 3,
            'dataInicio' => '2026-02-10',
            'dataFim' => '2026-02-12',
            'precoUnitario' => 250.00,
            'total' => 2250.00,
            'status' => 'rejeitado',
            'validoAte' => '2026-02-05',
        ],
    ];

    private static $clientes = [
        'cli_001' => [
            'id' => 'cli_001',
            'nome' => 'João Silva',
            'email' => 'joao@example.com',
            'telefone' => '+258 84 123 4567',
            'pais' => 'Portugal',
            'dataCadastro' => '2026-01-01',
        ],
        'cli_002' => [
            'id' => 'cli_002',
            'nome' => 'Maria Santos',
            'email' => 'maria@example.com',
            'telefone' => '+258 82 987 6543',
            'pais' => 'Brasil',
            'dataCadastro' => '2026-01-05',
        ],
        'cli_003' => [
            'id' => 'cli_003',
            'nome' => 'Pedro Oliveira',
            'email' => 'pedro@example.com',
            'telefone' => '+258 85 555 1234',
            'pais' => 'Moçambique',
            'dataCadastro' => '2026-01-10',
        ],
    ];

    private static $reservas = [
        'res_001' => [
            'id' => 'res_001',
            'codigo' => 'RES-2026-001',
            'cliente' => 'João Silva',
            'email' => 'joao@example.com',
            'servico' => 'Experiência Ecológica',
            'pessoas' => 4,
            'dataInicio' => '2026-01-15',
            'dataFim' => '2026-01-16',
            'total' => 1200.00,
            'status' => 'confirmada',
            'pagamento' => [
                'status' => 'pago',
                'metodo' => 'online',
                'dataPagamento' => '2026-01-10',
            ],
        ],
        'res_002' => [
            'id' => 'res_002',
            'codigo' => 'RES-2026-002',
            'cliente' => 'Maria Santos',
            'email' => 'maria@example.com',
            'servico' => 'Passeio Cultural',
            'pessoas' => 2,
            'dataInicio' => '2026-01-20',
            'dataFim' => '2026-01-21',
            'total' => 800.00,
            'status' => 'confirmada',
            'pagamento' => [
                'status' => 'pendente',
                'metodo' => 'dinheiro',
                'dataPagamento' => null,
            ],
        ],
        'res_003' => [
            'id' => 'res_003',
            'codigo' => 'RES-2026-003',
            'cliente' => 'Pedro Oliveira',
            'email' => 'pedro@example.com',
            'servico' => 'Praia de Tofo',
            'pessoas' => 6,
            'dataInicio' => '2026-02-01',
            'dataFim' => '2026-02-01',
            'total' => 600.00,
            'status' => 'pendente',
            'pagamento' => [
                'status' => 'pendente',
                'metodo' => 'online',
                'dataPagamento' => null,
            ],
        ],
    ];

    public static function getCollection($name) {
        switch ($name) {
            case 'orcamentos':
                return array_values(self::$orcamentos);
            case 'reservas':
                return array_values(self::$reservas);
            case 'clientes':
                return array_values(self::$clientes);
            default:
                return [];
        }
    }

    public static function getDocument($name, $id) {
        switch ($name) {
            case 'orcamentos':
                return self::$orcamentos[$id] ?? null;
            case 'reservas':
                return self::$reservas[$id] ?? null;
            case 'clientes':
                return self::$clientes[$id] ?? null;
            default:
                return null;
        }
    }

    public static function createDocument($name, $data) {
        $prefix = match($name) {
            'orcamentos' => 'orc_',
            'reservas' => 'res_',
            'clientes' => 'cli_',
            default => 'doc_',
        };
        $id = $prefix . uniqid();
        $data['id'] = $id;
        
        switch ($name) {
            case 'orcamentos':
                self::$orcamentos[$id] = $data;
                break;
            case 'reservas':
                self::$reservas[$id] = $data;
                break;
            case 'clientes':
                self::$clientes[$id] = $data;
                break;
        }
        
        return $data;
    }

    public static function updateDocument($name, $id, $data) {
        switch ($name) {
            case 'orcamentos':
                if (isset(self::$orcamentos[$id])) {
                    self::$orcamentos[$id] = array_merge(self::$orcamentos[$id], $data);
                    return self::$orcamentos[$id];
                }
                break;
            case 'reservas':
                if (isset(self::$reservas[$id])) {
                    self::$reservas[$id] = array_merge(self::$reservas[$id], $data);
                    return self::$reservas[$id];
                }
                break;
            case 'clientes':
                if (isset(self::$clientes[$id])) {
                    self::$clientes[$id] = array_merge(self::$clientes[$id], $data);
                    return self::$clientes[$id];
                }
                break;
        }
        return null;
    }

    public static function deleteDocument($name, $id) {
        switch ($name) {
            case 'orcamentos':
                unset(self::$orcamentos[$id]);
                return true;
            case 'reservas':
                unset(self::$reservas[$id]);
                return true;
            case 'clientes':
                unset(self::$clientes[$id]);
                return true;
        }
        return false;
    }
}
