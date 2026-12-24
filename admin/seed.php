<?php
/**
 * Script para adicionar dados de teste no Firestore
 * Execute: php admin/seed.php
 */

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/config/firebase.php';

echo "=== Seeding Firestore ===\n";

// Dados de teste - Orçamentos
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

// Dados de teste - Clientes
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

// Adicionar orçamentos
echo "\nAdicionando orçamentos...\n";
foreach ($orcamentos as $orcamento) {
    $result = $firebase->createDocument('orcamentos', $orcamento);
    if ($result) {
        echo "✓ Orçamento criado: {$orcamento['codigo']}\n";
    } else {
        echo "✗ Erro ao criar orçamento: {$orcamento['codigo']}\n";
    }
}

// Adicionar clientes
echo "\nAdicionando clientes...\n";
foreach ($clientes as $cliente) {
    $result = $firebase->createDocument('clientes', $cliente);
    if ($result) {
        echo "✓ Cliente criado: {$cliente['nome']}\n";
    } else {
        echo "✗ Erro ao criar cliente: {$cliente['nome']}\n";
    }
}

echo "\n=== Seed completo! ===\n";
