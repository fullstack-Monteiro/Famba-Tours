<?php
/**
 * Vista de Gestão de Reservas
 */

$pageTitle = 'Reservas';
$currentPage = 'reservas';
?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Famba Tours - Gestão de Reservas</title>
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
            display: block;
            text-decoration: none;
        }

        .nav-link:hover {
            background: #F0F3F1;
            border-left-color: #3E7F5B;
            color: #3E7F5B;
        }

        .nav-link.active {
            background: #EBF3F0;
            border-left-color: #3E7F5B;
            color: #3E7F5B;
            font-weight: 600;
        }

        .nav-section {
            padding: 10px 0;
            border-bottom: 1px solid #DCE5E1;
        }

        .nav-section-title {
            padding: 10px 20px;
            font-size: 12px;
            font-weight: 700;
            color: #8B9E99;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .nav-logout {
            padding: 20px;
            border-top: 1px solid #DCE5E1;
            margin-top: auto;
        }

        .btn-logout {
            background: #E63946;
            border: none;
            color: white;
            padding: 10px 20px;
            border-radius: 6px;
            width: 100%;
            cursor: pointer;
            transition: background 0.3s;
            font-weight: 600;
        }

        .btn-logout:hover {
            background: #D62828;
        }

        .header {
            background: white;
            border-bottom: 1px solid #DCE5E1;
            padding: 20px 30px;
            margin-left: 250px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header-title h1 {
            font-size: 28px;
            color: #132B27;
            margin: 0;
        }

        .header-user {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .user-avatar {
            width: 40px;
            height: 40px;
            background: #3E7F5B;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .main-content {
            margin-left: 250px;
            padding: 30px;
        }

        .content-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }

        .btn-primary-custom {
            background: #3E7F5B;
            border: none;
            color: white;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }

        .btn-primary-custom:hover {
            background: #316649;
            color: white;
        }

        .filters {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            display: flex;
            gap: 15px;
            align-items: center;
            flex-wrap: wrap;
        }

        .filter-search {
            flex: 1;
            min-width: 250px;
        }

        .filter-search input {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            font-size: 14px;
        }

        .filter-status {
            min-width: 150px;
        }

        .filter-status select {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            font-size: 14px;
        }

        .table-container {
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        thead {
            background: #F0F3F1;
            border-bottom: 2px solid #DCE5E1;
        }

        th {
            padding: 15px;
            text-align: left;
            font-weight: 600;
            color: #4B5F5A;
            font-size: 14px;
        }

        td {
            padding: 15px;
            border-bottom: 1px solid #DCE5E1;
        }

        tbody tr:hover {
            background: #F9FAFB;
        }

        .badge {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
        }

        .badge-pendente {
            background: #FEE4E2;
            color: #D97706;
        }

        .badge-confirmada {
            background: #ECFDF5;
            color: #059669;
        }

        .badge-cancelada {
            background: #FEE2E2;
            color: #DC2626;
        }

        .badge-finalizada {
            background: #EFF6FF;
            color: #0284C7;
        }

        .badge-pago {
            background: #ECFDF5;
            color: #059669;
        }

        .badge-pendente-pag {
            background: #FEE4E2;
            color: #D97706;
        }

        .badge-refundado {
            background: #FEE2E2;
            color: #DC2626;
        }

        .actions {
            display: flex;
            gap: 10px;
        }

        .btn-action {
            padding: 6px 12px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
            font-weight: 600;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .btn-view {
            background: #E0F2FE;
            color: #0284C7;
        }

        .btn-view:hover {
            background: #0284C7;
            color: white;
        }

        .btn-delete {
            background: #FEE2E2;
            color: #DC2626;
        }

        .btn-delete:hover {
            background: #DC2626;
            color: white;
        }

        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            align-items: center;
            justify-content: center;
        }

        .modal.show {
            display: flex;
        }

        .modal-content {
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            max-width: 600px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
        }

        .modal-header {
            padding: 20px;
            border-bottom: 1px solid #DCE5E1;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .modal-header h2 {
            margin: 0;
            font-size: 20px;
            color: #132B27;
        }

        .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #8B9E99;
        }

        .modal-body {
            padding: 20px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #4B5F5A;
            font-size: 14px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 10px 15px;
            border: 1px solid #DCE5E1;
            border-radius: 6px;
            font-size: 14px;
            font-family: inherit;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #3E7F5B;
            box-shadow: 0 0 0 3px rgba(62, 127, 91, 0.1);
        }

        .modal-footer {
            padding: 20px;
            border-top: 1px solid #DCE5E1;
            display: flex;
            gap: 10px;
            justify-content: flex-end;
        }

        .btn-cancel {
            background: #F0F3F1;
            color: #4B5F5A;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
        }

        .btn-save {
            background: #3E7F5B;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
        }

        .btn-save:hover {
            background: #316649;
        }

        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: #8B9E99;
        }

        .empty-state i {
            font-size: 48px;
            margin-bottom: 15px;
            display: block;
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
                margin-left: 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 15px;
            }

            .content {
                margin-left: 0;
                padding: 20px;
            }

            .content-header {
                flex-direction: column;
            }

            .btn-primary-custom {
                width: 100%;
            }

            .filters {
                flex-direction: column;
            }

            .filter-search {
                width: 100%;
            }

            .filter-status {
                width: 100%;
            }

            table {
                font-size: 12px;
            }

            th, td {
                padding: 10px;
            }

            .actions {
                flex-direction: column;
            }

            .btn-action {
                width: 100%;
                justify-content: center;
            }
        }

        @media (max-width: 480px) {
            .sidebar {
                width: 200px;
            }

            .content {
                padding: 15px;
            }

            .header {
                padding: 10px 15px;
            }

            .header-title {
                font-size: 16px;
            }

            table {
                font-size: 11px;
            }
        }
    </style>
</head>
<body>
    <!-- Sidebar -->
    <div class="sidebar">
        <div class="sidebar-logo">
            Famba<span class="accent">Tours</span>
        </div>

        <div class="nav-section">
            <div class="nav-section-title">Principal</div>
            <a href="dashboard" class="nav-link">
                <i class="fas fa-chart-line"></i> Dashboard
            </a>
        </div>

        <div class="nav-section">
            <div class="nav-section-title">Gestão</div>
            <a href="orcamentos" class="nav-link">
                <i class="fas fa-file-invoice-dollar"></i> Orçamentos
            </a>
            <a href="reservas" class="nav-link active">
                <i class="fas fa-calendar-check"></i> Reservas
            </a>
            <a href="clientes" class="nav-link">
                <i class="fas fa-users"></i> Clientes
            </a>
            <a href="pagamentos" class="nav-link">
                <i class="fas fa-credit-card"></i> Pagamentos
            </a>
        </div>

        <div class="nav-logout">
            <button class="btn-logout" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Sair
            </button>
        </div>
    </div>

    <!-- Header -->
    <div class="header">
        <button class="hamburger" onclick="toggleSidebar()">
            <i class="fas fa-bars"></i>
        </button>
        <div class="header-title">
            <h1><i class="fas fa-calendar-check"></i> Reservas</h1>
        </div>
        <div class="header-user">
            <div class="user-avatar">A</div>
            <span><?php echo $_SESSION['admin_email'] ?? 'Admin'; ?></span>
        </div>
    </div>

    <!-- Overlay para mobile -->
    <div class="sidebar-overlay" onclick="toggleSidebar()"></div>

    <!-- Main Content -->
    <div class="main-content">
        <div class="content-header">
            <div>
                <p style="color: #8B9E99; margin: 0;">Total de reservas: <strong id="totalReservas">0</strong></p>
            </div>
            <button class="btn-primary-custom" onclick="abrirModalCriar()">
                <i class="fas fa-plus"></i> Nova Reserva
            </button>
        </div>

        <!-- Filtros -->
        <div class="filters">
            <div class="filter-search">
                <input type="text" id="searchInput" placeholder="Buscar por código, cliente ou serviço..." onkeyup="filtrarTabela()">
            </div>
            <div class="filter-status">
                <select id="filterStatus" onchange="filtrarTabela()">
                    <option value="">Todos os status</option>
                    <option value="pendente">Pendente</option>
                    <option value="confirmada">Confirmada</option>
                    <option value="cancelada">Cancelada</option>
                    <option value="finalizada">Finalizada</option>
                </select>
            </div>
        </div>

        <!-- Tabela -->
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Cliente</th>
                        <th>Serviço</th>
                        <th>Pessoas</th>
                        <th>Data Início</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Pagamento</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody id="tabelaReservas">
                    <tr>
                        <td colspan="9" class="empty-state">
                            <i class="fas fa-inbox"></i>
                            <p>Carregando reservas...</p>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Modal Criar/Editar -->
    <div id="modalReserva" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Nova Reserva</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Código</label>
                    <input type="text" id="codigo" placeholder="RES-2026-001" required>
                </div>
                <div class="form-group">
                    <label>Cliente</label>
                    <input type="text" id="cliente" placeholder="Nome do cliente" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="email" placeholder="cliente@example.com" required>
                </div>
                <div class="form-group">
                    <label>Serviço</label>
                    <input type="text" id="servico" placeholder="Nome do serviço" required>
                </div>
                <div class="form-group">
                    <label>Pessoas</label>
                    <input type="number" id="pessoas" placeholder="4" required>
                </div>
                <div class="form-group">
                    <label>Data Início</label>
                    <input type="date" id="dataInicio" required>
                </div>
                <div class="form-group">
                    <label>Data Fim</label>
                    <input type="date" id="dataFim" required>
                </div>
                <div class="form-group">
                    <label>Total (MZN)</label>
                    <input type="number" id="total" placeholder="1200.00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="status" required>
                        <option value="pendente">Pendente</option>
                        <option value="confirmada">Confirmada</option>
                        <option value="cancelada">Cancelada</option>
                        <option value="finalizada">Finalizada</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status de Pagamento</label>
                    <select id="statusPagamento" required>
                        <option value="pendente">Pendente</option>
                        <option value="pago">Pago</option>
                        <option value="refundado">Refundado</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Método de Pagamento</label>
                    <select id="metodoPagamento" required>
                        <option value="dinheiro">Dinheiro</option>
                        <option value="online">Online</option>
                        <option value="outro">Outro</option>
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                <button class="btn-save" onclick="salvarReserva()">Salvar</button>
            </div>
        </div>
    </div>

    <script>
        let reservasData = [];
        let edicaoId = null;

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

        function carregarReservas() {
            fetch('/admin/api/reservas')
                .then(response => response.json())
                .then(data => {
                    reservasData = Array.isArray(data) ? data : [];
                    renderizarTabela();
                })
                .catch(error => {
                    console.error('Erro:', error);
                    reservasData = [];
                    renderizarTabela();
                });
        }

        function renderizarTabela() {
            const tbody = document.getElementById('tabelaReservas');
            const totalReservas = document.getElementById('totalReservas');

            if (reservasData.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="9" class="empty-state">
                            <i class="fas fa-inbox"></i>
                            <p>Nenhuma reserva encontrada</p>
                        </td>
                    </tr>
                `;
                totalReservas.textContent = '0';
                return;
            }

            tbody.innerHTML = reservasData.map(res => `
                <tr>
                    <td data-label="Código"><strong>${res.codigo || '-'}</strong></td>
                    <td data-label="Cliente">${res.cliente || '-'}</td>
                    <td data-label="Serviço">${res.servico || '-'}</td>
                    <td data-label="Pessoas">${res.pessoas || '-'}</td>
                    <td data-label="Data">${res.dataInicio || '-'}</td>
                    <td data-label="Total">MZN ${(res.total || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                    <td data-label="Status"><span class="badge badge-${res.status}">${res.status}</span></td>
                    <td data-label="Pag."><span class="badge badge-${res.pagamento?.status || 'pendente'}">${res.pagamento?.status || 'Pendente'}</span></td>
                    <td data-label="Ações">
                        <div class="actions">
                            <button class="btn-action btn-view" onclick="editarReserva('${res.id}')">
                                <i class="fas fa-edit"></i> Editar
                            </button>
                            <button class="btn-action btn-delete" onclick="deletarReserva('${res.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');

            totalReservas.textContent = reservasData.length;
        }

        function abrirModalCriar() {
            edicaoId = null;
            document.getElementById('modalTitle').textContent = 'Nova Reserva';
            document.getElementById('codigo').value = '';
            document.getElementById('cliente').value = '';
            document.getElementById('email').value = '';
            document.getElementById('servico').value = '';
            document.getElementById('pessoas').value = '';
            document.getElementById('dataInicio').value = '';
            document.getElementById('dataFim').value = '';
            document.getElementById('total').value = '';
            document.getElementById('status').value = 'pendente';
            document.getElementById('statusPagamento').value = 'pendente';
            document.getElementById('metodoPagamento').value = 'dinheiro';
            document.getElementById('modalReserva').classList.add('show');
        }

        function editarReserva(id) {
            const reserva = reservasData.find(r => r.id === id);
            if (!reserva) return;

            edicaoId = id;
            document.getElementById('modalTitle').textContent = 'Editar Reserva';
            document.getElementById('codigo').value = reserva.codigo || '';
            document.getElementById('cliente').value = reserva.cliente || '';
            document.getElementById('email').value = reserva.email || '';
            document.getElementById('servico').value = reserva.servico || '';
            document.getElementById('pessoas').value = reserva.pessoas || '';
            document.getElementById('dataInicio').value = reserva.dataInicio || '';
            document.getElementById('dataFim').value = reserva.dataFim || '';
            document.getElementById('total').value = reserva.total || '';
            document.getElementById('status').value = reserva.status || 'pendente';
            document.getElementById('statusPagamento').value = reserva.pagamento?.status || 'pendente';
            document.getElementById('metodoPagamento').value = reserva.pagamento?.metodo || 'dinheiro';
            document.getElementById('modalReserva').classList.add('show');
        }

        function fecharModal() {
            document.getElementById('modalReserva').classList.remove('show');
        }

        function salvarReserva() {
            const data = {
                codigo: document.getElementById('codigo').value,
                cliente: document.getElementById('cliente').value,
                email: document.getElementById('email').value,
                servico: document.getElementById('servico').value,
                pessoas: parseInt(document.getElementById('pessoas').value),
                dataInicio: document.getElementById('dataInicio').value,
                dataFim: document.getElementById('dataFim').value,
                total: parseFloat(document.getElementById('total').value),
                status: document.getElementById('status').value,
                pagamento: {
                    status: document.getElementById('statusPagamento').value,
                    metodo: document.getElementById('metodoPagamento').value,
                    dataPagamento: new Date().toISOString().split('T')[0]
                }
            };

            const method = edicaoId ? 'PUT' : 'POST';
            const url = edicaoId ? `/admin/api/reservas/${edicaoId}` : '/admin/api/reservas';

            fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                if (result.id) {
                    carregarReservas();
                    fecharModal();
                }
            })
            .catch(error => console.error('Erro:', error));
        }

        function deletarReserva(id) {
            if (!confirm('Tem certeza que deseja deletar esta reserva?')) return;

            fetch(`/admin/api/reservas/${id}`, { method: 'DELETE' })
                .then(response => response.json())
                .then(() => carregarReservas())
                .catch(error => console.error('Erro:', error));
        }

        function filtrarTabela() {
            const search = document.getElementById('searchInput').value.toLowerCase();
            const status = document.getElementById('filterStatus').value;

            const tabelaReservas = document.getElementById('tabelaReservas');
            const filtradas = reservasData.filter(res => {
                const matchSearch = (res.codigo || '').toLowerCase().includes(search) ||
                                   (res.cliente || '').toLowerCase().includes(search) ||
                                   (res.servico || '').toLowerCase().includes(search);
                const matchStatus = !status || res.status === status;
                return matchSearch && matchStatus;
            });

            if (filtradas.length === 0) {
                tabelaReservas.innerHTML = `
                    <tr>
                        <td colspan="9" class="empty-state">
                            <i class="fas fa-search"></i>
                            <p>Nenhuma reserva encontrada</p>
                        </td>
                    </tr>
                `;
                return;
            }

            tabelaReservas.innerHTML = filtradas.map(res => `
                <tr>
                    <td><strong>${res.codigo || '-'}</strong></td>
                    <td>${res.cliente || '-'}</td>
                    <td>${res.servico || '-'}</td>
                    <td>${res.pessoas || '-'}</td>
                    <td>${res.dataInicio || '-'}</td>
                    <td>MZN ${(res.total || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                    <td><span class="badge badge-${res.status}">${res.status}</span></td>
                    <td><span class="badge badge-${res.pagamento?.status || 'pendente'}">${res.pagamento?.status || 'Pendente'}</span></td>
                    <td>
                        <div class="actions">
                            <button class="btn-action btn-view" onclick="editarReserva('${res.id}')">
                                <i class="fas fa-edit"></i> Editar
                            </button>
                            <button class="btn-action btn-delete" onclick="deletarReserva('${res.id}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        function logout() {
            fetch('/admin/api/auth/logout')
                .then(() => window.location.href = '/admin/')
                .catch(error => console.error('Erro:', error));
        }

        // Carregar reservas ao abrir página
        carregarReservas();
        setInterval(carregarReservas, 30000); // Atualizar a cada 30 segundos
    </script>
</body>
</html>
