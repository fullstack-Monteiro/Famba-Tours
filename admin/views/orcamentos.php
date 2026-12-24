<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Famba Tours - Gestão de Orçamentos</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/admin/css/responsive.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background: #F6F8F7;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .sidebar {
            background: white;
            border-right: 1px solid #DCE5E1;
            min-height: 100vh;
            padding: 20px 0;
            position: fixed;
            left: 0;
            top: 0;
            width: 250px;
            overflow-y: auto;
        }

        .sidebar-logo {
            padding: 20px;
            border-bottom: 1px solid #DCE5E1;
            margin-bottom: 20px;
            font-size: 18px;
            font-weight: bold;
            color: #132B27;
        }

        .sidebar-logo .accent {
            color: #3E7F5B;
        }

        .nav-link {
            color: #4B5F5A;
            padding: 12px 20px;
            border-left: 3px solid transparent;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
        }

        .nav-link:hover {
            background: #F6F8F7;
            color: #132B27;
        }

        .nav-link.active {
            background: #F6F8F7;
            border-left-color: #3E7F5B;
            color: #3E7F5B;
            font-weight: 600;
        }

        .nav-link i {
            width: 20px;
            text-align: center;
        }

        .header {
            background: white;
            border-bottom: 1px solid #DCE5E1;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-left: 250px;
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .hamburger {
            display: none;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #132B27;
            padding: 10px;
        }

        .sidebar.mobile-open {
            left: 0;
        }

        .sidebar-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 99;
        }

        .sidebar-overlay.show {
            display: block;
        }

        .header-title {
            font-size: 20px;
            font-weight: 600;
            color: #132B27;
        }

        .content {
            margin-left: 250px;
            padding: 30px;
            min-height: calc(100vh - 70px);
        }

        @media (max-width: 768px) {
            .hamburger {
                display: block;
            }

            .sidebar {
                transform: translateX(-100%);
                transition: transform 0.3s ease;
                z-index: 101;
                width: 220px;
            }

            .sidebar.mobile-open {
                transform: translateX(0);
            }

            .header {
                margin-left: 0 !important;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 10px;
                padding: 12px 15px !important;
                flex-wrap: wrap;
            }

            .header-title {
                font-size: 16px;
                flex: 1;
            }

            .content {
                margin-left: 0 !important;
                padding: 15px !important;
            }

            .page-header {
                flex-direction: column;
                align-items: stretch;
                gap: 15px;
            }

            .btn-novo {
                width: 100%;
            }

            .filters {
                flex-direction: column;
                gap: 10px !important;
                align-items: stretch !important;
            }

            .filter-group {
                min-width: 100% !important;
            }

            .filter-group input,
            .filter-group select {
                width: 100%;
            }

            .filter-buttons {
                flex-wrap: wrap;
                width: 100%;
            }

            .btn-filter {
                flex: 1;
                min-width: 48%;
            }

            .table-container {
                overflow-x: auto;
            }

            table {
                font-size: 12px;
                display: block;
                width: 100%;
            }

            thead {
                display: none;
            }

            tbody,
            tr,
            td {
                display: block;
                width: 100%;
            }

            tr {
                margin-bottom: 15px;
                border: 1px solid #DCE5E1;
                border-radius: 8px;
                overflow: hidden;
                background: white;
            }

            td {
                padding: 10px 12px;
                border-bottom: 1px solid #DCE5E1;
                text-align: left;
                position: relative;
                padding-left: 110px;
            }

            td:before {
                content: attr(data-label);
                position: absolute;
                left: 0;
                width: 100px;
                padding: 10px 12px;
                background: #F6F8F7;
                font-weight: 600;
                color: #132B27;
                font-size: 11px;
            }

            td:last-child {
                border-bottom: none;
            }

            .actions {
                flex-direction: column;
                gap: 8px;
                width: 100%;
            }

            .btn-action {
                width: 100%;
                justify-content: center;
                font-size: 11px;
                padding: 8px 10px;
            }

            .modal-content {
                width: 95% !important;
                max-height: 95vh;
            }

            .modal-body {
                max-height: calc(95vh - 120px);
                overflow-y: auto;
            }

            .form-group {
                margin-bottom: 15px;
            }

            .form-group label {
                font-size: 12px;
            }

            .form-group input,
            .form-group select,
            .form-group textarea {
                font-size: 14px;
                padding: 10px 12px;
            }
        }

        @media (max-width: 480px) {
            .sidebar {
                width: 200px;
            }

            .header {
                padding: 10px 12px !important;
            }

            .header-title {
                font-size: 14px;
            }

            .content {
                padding: 10px !important;
            }

            .page-title {
                font-size: 18px;
                margin-bottom: 15px;
            }

            .btn-novo {
                font-size: 12px;
                padding: 8px 12px;
            }

            .filter-group label {
                font-size: 11px;
            }

            .filter-group input,
            .filter-group select {
                font-size: 12px;
                padding: 8px 10px;
            }

            table {
                font-size: 11px;
            }

            td {
                padding: 8px 10px;
                padding-left: 95px;
            }

            td:before {
                width: 90px;
                font-size: 10px;
                padding: 8px 10px;
            }

            .badge {
                font-size: 10px;
                padding: 4px 8px;
            }

            .btn-action {
                font-size: 10px;
                padding: 6px 8px;
            }

            .modal-header h2 {
                font-size: 16px;
            }

            .modal-close {
                font-size: 20px;
            }
        }

        .page-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }

        .page-title {
            font-size: 28px;
            font-weight: bold;
            color: #132B27;
        }

        .btn-novo {
            background: #3E7F5B;
            color: white;
            padding: 10px 20px;
            border-radius: 6px;
            border: none;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.3s;
        }

        .btn-novo:hover {
            background: #316649;
            color: white;
        }

        .filters {
            background: white;
            padding: 20px;
            border-radius: 12px;
            border: 1px solid #DCE5E1;
            margin-bottom: 25px;
            display: flex;
            gap: 15px;
            align-items: flex-end;
            flex-wrap: wrap;
        }

        .filter-group {
            flex: 1;
            min-width: 200px;
        }

        .filter-group label {
            font-size: 14px;
            font-weight: 600;
            color: #132B27;
            margin-bottom: 5px;
            display: block;
        }

        .filter-group input,
        .filter-group select {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            font-size: 14px;
        }

        .filter-buttons {
            display: flex;
            gap: 10px;
        }

        .btn-filter {
            padding: 8px 20px;
            border-radius: 6px;
            border: none;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 14px;
        }

        .btn-filter.active {
            background: #3E7F5B;
            color: white;
        }

        .btn-filter.inactive {
            background: #F6F8F7;
            color: #4B5F5A;
            border: 1px solid #DCE5E1;
        }

        .btn-filter.inactive:hover {
            background: #DCE5E1;
        }

        .table-container {
            background: white;
            border-radius: 12px;
            border: 1px solid #DCE5E1;
            overflow: hidden;
        }

        .table {
            margin-bottom: 0;
        }

        .table thead {
            background: #F6F8F7;
            border-bottom: 2px solid #DCE5E1;
        }

        .table th {
            color: #132B27;
            font-weight: 600;
            padding: 15px;
            border: none;
        }

        .table td {
            padding: 15px;
            border-bottom: 1px solid #DCE5E1;
            color: #4B5F5A;
        }

        .table tbody tr:hover {
            background: #F6F8F7;
        }

        .badge {
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
        }

        .badge-rascunho {
            background: #E8E8E8;
            color: #666;
        }

        .badge-enviado {
            background: #E3F2FD;
            color: #1976D2;
        }

        .badge-aceito {
            background: #E8F5E9;
            color: #388E3C;
        }

        .badge-rejeitado {
            background: #FFEBEE;
            color: #C62828;
        }

        .badge-expirado {
            background: #FFF3E0;
            color: #F57C00;
        }

        .action-buttons {
            display: flex;
            gap: 8px;
        }

        .btn-action {
            padding: 6px 10px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
            transition: all 0.3s;
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }

        .btn-view {
            background: #E3F2FD;
            color: #1976D2;
        }

        .btn-view:hover {
            background: #1976D2;
            color: white;
        }

        .btn-edit {
            background: #FFF3E0;
            color: #F57C00;
        }

        .btn-edit:hover {
            background: #F57C00;
            color: white;
        }

        .btn-send {
            background: #E8F5E9;
            color: #388E3C;
        }

        .btn-send:hover {
            background: #388E3C;
            color: white;
        }

        .btn-delete {
            background: #FFEBEE;
            color: #C62828;
        }

        .btn-delete:hover {
            background: #C62828;
            color: white;
        }

        .loading {
            text-align: center;
            padding: 40px;
            color: #4B5F5A;
        }

        .spinner-border {
            color: #3E7F5B;
        }

        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: #4B5F5A;
        }

        .empty-state i {
            font-size: 48px;
            color: #DCE5E1;
            margin-bottom: 15px;
        }

        .modal-header {
            background: #F6F8F7;
            border-bottom: 1px solid #DCE5E1;
        }

        .modal-title {
            font-weight: 600;
            color: #132B27;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            font-weight: 600;
            color: #132B27;
            margin-bottom: 8px;
            display: block;
            font-size: 14px;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            font-size: 14px;
            font-family: inherit;
        }

        .form-group textarea {
            resize: vertical;
            min-height: 100px;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: #3E7F5B;
            box-shadow: 0 0 0 3px rgba(62, 127, 91, 0.1);
        }

        .alert {
            border-radius: 6px;
            padding: 12px 15px;
        }

        .nav-logout {
            margin-top: auto;
            border-top: 1px solid #DCE5E1;
            padding-top: 20px;
        }

        @media (max-width: 768px) {
            .sidebar {
                width: 100%;
                position: static;
                height: auto;
                border-right: none;
                border-bottom: 1px solid #DCE5E1;
            }

            .header,
            .content {
                margin-left: 0;
            }

            .filters {
                flex-direction: column;
                align-items: stretch;
            }

            .filter-group {
                min-width: auto;
            }

            .action-buttons {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <!-- Sidebar -->
    <div class="sidebar">
        <div class="sidebar-logo">
            <span class="accent">Famba</span> Admin
        </div>

        <nav>
            <a href="/admin/dashboard" class="nav-link">
                <i class="fas fa-chart-line"></i>
                Dashboard
            </a>
            <a href="/admin/reservas" class="nav-link">
                <i class="fas fa-calendar-check"></i>
                Reservas
            </a>
            <a href="/admin/orcamentos" class="nav-link active">
                <i class="fas fa-file-invoice"></i>
                Orçamentos
            </a>
            <a href="/admin/clientes" class="nav-link">
                <i class="fas fa-users"></i>
                Clientes
            </a>
            <a href="/admin/pagamentos" class="nav-link">
                <i class="fas fa-credit-card"></i>
                Pagamentos
            </a>

            <div class="nav-logout">
                <a href="#" class="nav-link" onclick="handleLogout(event)">
                    <i class="fas fa-sign-out-alt"></i>
                    Sair
                </a>
            </div>
        </nav>
    </div>

    <!-- Overlay para mobile -->
    <div class="sidebar-overlay" onclick="toggleSidebar()"></div>

    <!-- Header -->
    <div class="header">
        <button class="hamburger" onclick="toggleSidebar()">
            <i class="fas fa-bars"></i>
        </button>
        <div class="header-title">
            <i class="fas fa-file-invoice"></i> Orçamentos
        </div>
        <div>
            <span style="color: #4B5F5A; font-size: 14px;">
                <?php echo htmlspecialchars($_SESSION['admin_email'] ?? 'Admin'); ?>
            </span>
        </div>
    </div>

    <!-- Content -->
    <div class="content">
        <!-- Page Header -->
        <div class="page-header">
            <h1 class="page-title">Gestão de Orçamentos</h1>
            <button class="btn-novo" onclick="openNovoModal()">
                <i class="fas fa-plus"></i> Novo Orçamento
            </button>
        </div>

        <!-- Filtros -->
        <div class="filters">
            <div class="filter-group" style="flex: 2;">
                <label>Buscar</label>
                <input 
                    type="text" 
                    id="searchInput" 
                    placeholder="Nome do cliente, código, serviço..."
                    onkeyup="filterTable()"
                >
            </div>

            <div class="filter-group">
                <label>Status</label>
                <select id="statusFilter" onchange="filterTable()">
                    <option value="">Todos</option>
                    <option value="rascunho">Rascunho</option>
                    <option value="enviado">Enviado</option>
                    <option value="aceito">Aceito</option>
                    <option value="rejeitado">Rejeitado</option>
                </select>
            </div>

            <div class="filter-buttons">
                <button class="btn-filter active" onclick="filterTable(''); this.classList.add('active'); document.querySelectorAll('.btn-filter').forEach(b => b !== this && b.classList.remove('active'));">
                    Todos
                </button>
                <button class="btn-filter inactive" onclick="filterTable('rascunho'); this.classList.add('active'); document.querySelectorAll('.btn-filter').forEach(b => b !== this && b.classList.remove('active'));">
                    Rascunho
                </button>
                <button class="btn-filter inactive" onclick="filterTable('enviado'); this.classList.add('active'); document.querySelectorAll('.btn-filter').forEach(b => b !== this && b.classList.remove('active'));">
                    Enviado
                </button>
            </div>
        </div>

        <!-- Tabela -->
        <div class="table-container">
            <div class="loading" id="loading">
                <div class="spinner-border" role="status">
                    <span class="visually-hidden">Carregando...</span>
                </div>
                <p>Carregando orçamentos...</p>
            </div>

            <div id="tableContent" style="display: none;">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Cliente</th>
                            <th>Serviço</th>
                            <th>Pessoas</th>
                            <th>Total</th>
                            <th>Válido até</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody id="tableBody">
                    </tbody>
                </table>
            </div>

            <div class="empty-state" id="emptyState" style="display: none;">
                <i class="fas fa-inbox"></i>
                <h4>Nenhum orçamento encontrado</h4>
                <p>Clique em "Novo Orçamento" para criar um</p>
            </div>
        </div>
    </div>

    <!-- Modal Novo/Editar -->
    <div class="modal fade" id="modalOrcamento" tabindex="-1">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitle">Novo Orçamento</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div id="modalAlert" class="alert" style="display: none;"></div>
                    
                    <form id="formOrcamento">
                        <!-- Seção 1: Cliente -->
                        <h6 class="text-dark mb-3">
                            <i class="fas fa-user"></i> Informações do Cliente
                        </h6>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Nome do Cliente *</label>
                                    <input type="text" id="nomeCliente" required>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Email</label>
                                    <input type="email" id="email">
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Telefone</label>
                                    <input type="tel" id="telefone">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>WhatsApp</label>
                                    <input type="tel" id="whatsapp">
                                </div>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Nº de Pessoas *</label>
                                    <input type="number" id="numeroPessoas" min="1" value="1" required>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Data da Atividade *</label>
                                    <input type="date" id="data" required>
                                </div>
                            </div>
                        </div>

                        <!-- Seção 2: Serviço -->
                        <hr>
                        <h6 class="text-dark mb-3">
                            <i class="fas fa-info-circle"></i> Serviço
                        </h6>

                        <div class="form-group">
                            <label>Tipo de Serviço *</label>
                            <input type="text" id="servicoSolicitado" placeholder="ex: Baía de Inhambane, City Tour, Safari" required>
                        </div>

                        <div class="form-group">
                            <label>Itinerário Detalhado *</label>
                            <textarea id="itinerario" placeholder="Descreva o itinerário passo a passo..." required></textarea>
                        </div>

                        <!-- Seção 3: Preços -->
                        <hr>
                        <h6 class="text-dark mb-3">
                            <i class="fas fa-money-bill-wave"></i> Preços
                        </h6>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Preço por Pessoa (MZN) *</label>
                                    <input type="number" id="precoPorPessoa" step="0.01" min="0" required onchange="calcularTotal()">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Total (MZN)</label>
                                    <input type="number" id="precoTotal" disabled style="background: #f0f0f0;">
                                </div>
                            </div>
                        </div>

                        <!-- Seção 4: Pagamento -->
                        <hr>
                        <h6 class="text-dark mb-3">
                            <i class="fas fa-credit-card"></i> Formas de Pagamento
                        </h6>

                        <div class="row">
                            <div class="col-md-6">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="pag_transferencia" value="transferencia_bancaria" checked>
                                    <label class="form-check-label" for="pag_transferencia">
                                        Transferência Bancária
                                    </label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="pag_mbway" value="mbway">
                                    <label class="form-check-label" for="pag_mbway">
                                        MBWay
                                    </label>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="pag_dinheiro" value="dinheiro">
                                    <label class="form-check-label" for="pag_dinheiro">
                                        Dinheiro
                                    </label>
                                </div>
                                <div class="form-check">
                                    <input class="form-check-input" type="checkbox" id="pag_cheque" value="cheque">
                                    <label class="form-check-label" for="pag_cheque">
                                        Cheque
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div class="row mt-3">
                            <div class="col-md-6">
                                <div class="form-group">
                                    <label>Prazo para Confirmação (dias) *</label>
                                    <input type="number" id="prazoPraConfirmacao" value="7" min="1" required>
                                </div>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Política de Cancelamento *</label>
                            <textarea id="politicaCancelamento" placeholder="ex: Cancelamento gratuito até 7 dias antes. Após isso, cobra-se 50% do valor." required></textarea>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                    <button type="button" class="btn btn-primary" onclick="salvarOrcamento()" id="submitBtn">
                        <span id="btnText">Criar Orçamento</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        const API_BASE = '/admin/api';
        let orcamentos = [];

        // Hamburger menu toggle
        function toggleSidebar() {
            const sidebar = document.querySelector('.sidebar');
            const overlay = document.querySelector('.sidebar-overlay');
            sidebar.classList.toggle('mobile-open');
            overlay.classList.toggle('show');
        }

        // Fechar sidebar ao clicar em um link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    toggleSidebar();
                }
            });
        });
        let currentOrcamento = null;
        const modal = new bootstrap.Modal(document.getElementById('modalOrcamento'));

        // Carregar orçamentos ao iniciar
        document.addEventListener('DOMContentLoaded', function() {
            loadOrcamentos();
            setDataMinima();
        });

        function setDataMinima() {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('data').min = today;
            if (!document.getElementById('data').value) {
                document.getElementById('data').value = today;
            }
        }

        async function loadOrcamentos() {
            try {
                const response = await fetch(API_BASE + '/orcamentos', {
                    credentials: 'include'
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        window.location.href = '/admin';
                        return;
                    }
                    throw new Error('Erro ao carregar orçamentos');
                }

                orcamentos = await response.json();
                renderTable();
            } catch (error) {
                console.error('Erro:', error);
                showAlert('Erro ao carregar orçamentos: ' + error.message, 'danger', 'loading');
            }
        }

        function renderTable() {
            const tbody = document.getElementById('tableBody');
            const loading = document.getElementById('loading');
            const tableContent = document.getElementById('tableContent');
            const emptyState = document.getElementById('emptyState');

            if (orcamentos.length === 0) {
                loading.style.display = 'none';
                tableContent.style.display = 'none';
                emptyState.style.display = 'block';
                return;
            }

            tbody.innerHTML = orcamentos.map(o => `
                <tr>
                    <td data-label="Código"><strong>${o.codigoReferencia || 'N/A'}</strong></td>
                    <td data-label="Cliente">${o.nomeCliente || 'N/A'}</td>
                    <td data-label="Serviço">${o.servicoSolicitado || 'N/A'}</td>
                    <td data-label="Pessoas">${o.numeroDePessoas || '-'}</td>
                    <td data-label="Preço">${(o.precoTotal || 0).toLocaleString('pt-BR')} MZN</td>
                    <td data-label="Validade">${new Date(o.dataValidade).toLocaleDateString('pt-BR')}</td>
                    <td data-label="Status">
                        <span class="badge badge-${o.status || 'rascunho'}">
                            ${(o.status || 'rascunho').charAt(0).toUpperCase() + (o.status || 'rascunho').slice(1)}
                        </span>
                    </td>
                    <td data-label="Ações">
                        <div class="action-buttons">
                            <button class="btn-action btn-view" onclick="viewOrcamento('${o.id}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-action btn-send" onclick="enviarOrcamento('${o.id}')" title="Enviar">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                            <button class="btn-action btn-delete" onclick="deletarOrcamento('${o.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            loading.style.display = 'none';
            tableContent.style.display = 'block';
            emptyState.style.display = 'none';
        }

        function openNovoModal() {
            currentOrcamento = null;
            document.getElementById('formOrcamento').reset();
            document.getElementById('modalTitle').textContent = 'Novo Orçamento';
            document.getElementById('btnText').textContent = 'Criar Orçamento';
            setDataMinima();
            modal.show();
        }

        function viewOrcamento(id) {
            const orc = orcamentos.find(o => o.id === id);
            if (!orc) return;

            currentOrcamento = id;
            document.getElementById('nomeCliente').value = orc.nomeCliente || '';
            document.getElementById('email').value = orc.contatos?.email || '';
            document.getElementById('telefone').value = orc.contatos?.telefone || '';
            document.getElementById('whatsapp').value = orc.contatos?.whatsapp || '';
            document.getElementById('numeroPessoas').value = orc.numeroDePessoas || '';
            document.getElementById('data').value = new Date(orc.data).toISOString().split('T')[0] || '';
            document.getElementById('servicoSolicitado').value = orc.servicoSolicitado || '';
            document.getElementById('itinerario').value = orc.itinerario || '';
            document.getElementById('precoPorPessoa').value = orc.precoPorPessoa || '';
            document.getElementById('prazoPraConfirmacao').value = orc.prazoPraConfirmacao || '7';
            document.getElementById('politicaCancelamento').value = orc.politicaCancelamento || '';

            calcularTotal();

            document.getElementById('modalTitle').textContent = 'Visualizar Orçamento';
            document.getElementById('btnText').textContent = 'Atualizar';
            modal.show();
        }

        function calcularTotal() {
            const pessoas = parseInt(document.getElementById('numeroPessoas').value) || 1;
            const preco = parseFloat(document.getElementById('precoPorPessoa').value) || 0;
            const total = pessoas * preco;
            document.getElementById('precoTotal').value = total.toFixed(2);
        }

        async function salvarOrcamento() {
            const nomeCliente = document.getElementById('nomeCliente').value;
            const servicoSolicitado = document.getElementById('servicoSolicitado').value;
            const itinerario = document.getElementById('itinerario').value;
            const numeroPessoas = parseInt(document.getElementById('numeroPessoas').value);
            const precoPorPessoa = parseFloat(document.getElementById('precoPorPessoa').value);
            const precoTotal = parseFloat(document.getElementById('precoTotal').value);
            const data = document.getElementById('data').value;
            const prazoPraConfirmacao = parseInt(document.getElementById('prazoPraConfirmacao').value);
            const politicaCancelamento = document.getElementById('politicaCancelamento').value;

            if (!nomeCliente || !servicoSolicitado || !itinerario) {
                showAlert('Preencha todos os campos obrigatórios', 'warning', 'modalAlert');
                return;
            }

            const formasPagamento = [];
            if (document.getElementById('pag_transferencia').checked) formasPagamento.push('transferencia_bancaria');
            if (document.getElementById('pag_mbway').checked) formasPagamento.push('mbway');
            if (document.getElementById('pag_dinheiro').checked) formasPagamento.push('dinheiro');
            if (document.getElementById('pag_cheque').checked) formasPagamento.push('cheque');

            if (formasPagamento.length === 0) {
                showAlert('Selecione ao menos uma forma de pagamento', 'warning', 'modalAlert');
                return;
            }

            const dataValidade = new Date(data);
            dataValidade.setDate(dataValidade.getDate() + prazoPraConfirmacao);

            const orc = {
                nomeCliente,
                numeroDePessoas: numeroPessoas,
                data: new Date(data).toISOString(),
                servicoSolicitado,
                itinerario,
                servicosIncluidos: [],
                servicosNaoIncluidos: [],
                precoPorPessoa,
                precoTotal,
                formasDePagamento: formasPagamento,
                prazoPraConfirmacao,
                politicaCancelamento,
                contatos: {
                    email: document.getElementById('email').value,
                    telefone: document.getElementById('telefone').value,
                    whatsapp: document.getElementById('whatsapp').value,
                },
                dataCriacao: new Date().toISOString(),
                dataValidade: dataValidade.toISOString(),
                status: 'rascunho',
            };

            if (!currentOrcamento) {
                orc.codigoReferencia = 'ORC-' + Date.now();
            }

            try {
                const method = currentOrcamento ? 'PUT' : 'POST';
                const url = currentOrcamento 
                    ? API_BASE + '/orcamentos/' + currentOrcamento 
                    : API_BASE + '/orcamentos';

                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(orc),
                    credentials: 'include'
                });

                if (!response.ok) throw new Error('Erro ao salvar');

                modal.hide();
                loadOrcamentos();
                showAlert(currentOrcamento ? 'Orçamento atualizado!' : 'Orçamento criado!', 'success', 'loading');
            } catch (error) {
                showAlert('Erro ao salvar: ' + error.message, 'danger', 'modalAlert');
            }
        }

        async function deletarOrcamento(id) {
            if (!confirm('Tem certeza que deseja deletar este orçamento?')) return;

            try {
                const response = await fetch(API_BASE + '/orcamentos/' + id, {
                    method: 'DELETE',
                    credentials: 'include'
                });

                if (!response.ok) throw new Error('Erro ao deletar');

                loadOrcamentos();
                showAlert('Orçamento deletado!', 'success', 'loading');
            } catch (error) {
                showAlert('Erro: ' + error.message, 'danger', 'loading');
            }
        }

        async function enviarOrcamento(id) {
            const orc = orcamentos.find(o => o.id === id);
            if (!orc) return;

            if (!confirm('Enviar orçamento para ' + orc.nomeCliente + '?')) return;

            try {
                const response = await fetch(API_BASE + '/orcamentos/' + id, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...orc, status: 'enviado' }),
                    credentials: 'include'
                });

                if (!response.ok) throw new Error('Erro ao enviar');

                loadOrcamentos();
                showAlert('Orçamento enviado para ' + orc.nomeCliente + '!', 'success', 'loading');
                // TODO: Enviar email
            } catch (error) {
                showAlert('Erro: ' + error.message, 'danger', 'loading');
            }
        }

        function filterTable(status = '') {
            const search = document.getElementById('searchInput').value.toLowerCase();
            const statusVal = status || document.getElementById('statusFilter').value;

            const filtered = orcamentos.filter(o => {
                const matchSearch = 
                    (o.nomeCliente?.toLowerCase() || '').includes(search) ||
                    (o.codigoReferencia?.includes(search) || false) ||
                    (o.servicoSolicitado?.toLowerCase() || '').includes(search);
                
                const matchStatus = !statusVal || o.status === statusVal;

                return matchSearch && matchStatus;
            });

            const tbody = document.getElementById('tableBody');
            tbody.innerHTML = filtered.map(o => `
                <tr>
                    <td data-label="Código"><strong>${o.codigoReferencia || 'N/A'}</strong></td>
                    <td data-label="Cliente">${o.nomeCliente || 'N/A'}</td>
                    <td data-label="Serviço">${o.servicoSolicitado || 'N/A'}</td>
                    <td data-label="Pessoas">${o.numeroDePessoas || '-'}</td>
                    <td data-label="Preço">${(o.precoTotal || 0).toLocaleString('pt-BR')} MZN</td>
                    <td data-label="Validade">${new Date(o.dataValidade).toLocaleDateString('pt-BR')}</td>
                    <td data-label="Status">
                        <span class="badge badge-${o.status || 'rascunho'}">
                            ${(o.status || 'rascunho').charAt(0).toUpperCase() + (o.status || 'rascunho').slice(1)}
                        </span>
                    </td>
                    <td data-label="Ações">
                        <div class="action-buttons">
                            <button class="btn-action btn-view" onclick="viewOrcamento('${o.id}')">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-action btn-send" onclick="enviarOrcamento('${o.id}')" title="Enviar">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                            <button class="btn-action btn-delete" onclick="deletarOrcamento('${o.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            if (filtered.length === 0 && orcamentos.length > 0) {
                tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 40px; color: #4B5F5A;">Nenhum orçamento encontrado</td></tr>';
            }
        }

        function showAlert(message, type, elementId) {
            const element = document.getElementById(elementId);
            if (element) {
                element.style.display = 'block';
                element.className = 'alert alert-' + type;
                element.textContent = message;
            }
        }

        function handleLogout(event) {
            event.preventDefault();
            fetch(API_BASE + '/auth/logout', { credentials: 'include' }).then(() => {
                window.location.href = '/admin';
            });
        }
    </script>
</body>
</html>
