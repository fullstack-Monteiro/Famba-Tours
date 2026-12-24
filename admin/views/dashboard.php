<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Famba Tours - Admin Dashboard</title>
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

        .nav-logout {
            margin-top: auto;
            border-top: 1px solid #DCE5E1;
            padding-top: 20px;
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

        .header-title {
            font-size: 20px;
            font-weight: 600;
            color: #132B27;
        }

        .header-user {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .user-info {
            text-align: right;
        }

        .user-name {
            font-size: 14px;
            font-weight: 600;
            color: #132B27;
        }

        .user-email {
            font-size: 12px;
            color: #4B5F5A;
        }

        .content {
            margin-left: 250px;
            padding: 30px;
            min-height: calc(100vh - 70px);
        }

        .metric-card {
            background: white;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid #DCE5E1;
            margin-bottom: 20px;
        }

        .metric-label {
            color: #4B5F5A;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 10px;
        }

        .metric-value {
            font-size: 32px;
            font-weight: bold;
            color: #132B27;
        }

        .metric-icon {
            font-size: 24px;
            color: #3E7F5B;
            opacity: 0.6;
        }

        .table-container {
            background: white;
            border-radius: 12px;
            border: 1px solid #DCE5E1;
            overflow: hidden;
        }

        .table-header {
            padding: 20px;
            border-bottom: 1px solid #DCE5E1;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .table-title {
            font-size: 18px;
            font-weight: 600;
            color: #132B27;
        }

        .btn-primary {
            background: #3E7F5B;
            border: none;
        }

        .btn-primary:hover {
            background: #316649;
        }

        .badge-success {
            background: #E8F5E9;
            color: #2E7D32;
        }

        .badge-warning {
            background: #FFF3E0;
            color: #E65100;
        }

        .badge-danger {
            background: #FFEBEE;
            color: #C62828;
        }

        .loading {
            text-align: center;
            padding: 40px;
            color: #4B5F5A;
        }

        .spinner-border {
            color: #3E7F5B;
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

            .header-title {
                flex: 1;
            }

            .content {
                margin-left: 0;
                padding: 20px;
            }

            .nav-link {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px 20px;
                border-left: 3px solid transparent;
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
            <a href="/admin/dashboard" class="nav-link active" data-page="dashboard">
                <i class="fas fa-chart-line"></i>
                Dashboard
            </a>
            <a href="/admin/reservas" class="nav-link" data-page="reservas">
                <i class="fas fa-calendar-check"></i>
                Reservas
            </a>
            <a href="/admin/orcamentos" class="nav-link" data-page="orcamentos">
                <i class="fas fa-file-invoice"></i>
                Orçamentos
            </a>
            <a href="/admin/clientes" class="nav-link" data-page="clientes">
                <i class="fas fa-users"></i>
                Clientes
            </a>
            <a href="/admin/pagamentos" class="nav-link" data-page="pagamentos">
                <i class="fas fa-credit-card"></i>
                Pagamentos
            </a>

            <div class="nav-logout">
                <a href="/admin/api/auth/logout" class="nav-link" onclick="handleLogout(event)">
                    <i class="fas fa-sign-out-alt"></i>
                    Sair
                </a>
            </div>
        </nav>
    </div>

    <!-- Header -->
    <div class="header">
        <button class="hamburger" onclick="toggleSidebar()">
            <i class="fas fa-bars"></i>
        </button>
        <div class="header-title">
            <i class="fas fa-chart-line"></i> Dashboard
        </div>
        <div class="header-user">
            <div class="user-info">
                <div class="user-name"><?php echo htmlspecialchars($_SESSION['admin_email'] ?? 'Admin'); ?></div>
                <div class="user-email">Admin Master</div>
            </div>
            <img src="https://via.placeholder.com/40" class="rounded-circle" alt="Avatar">
        </div>
    </div>

    <!-- Overlay para mobile -->
    <div class="sidebar-overlay" onclick="toggleSidebar()"></div>

    <!-- Content -->
    <div class="content">
        <div class="row mb-4">
            <div class="col-md-3">
                <div class="metric-card">
                    <div class="metric-label">
                        <i class="fas fa-calendar-check metric-icon"></i>
                        Reservas (Mês)
                    </div>
                    <div class="metric-value" id="totalReservas">-</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="metric-card">
                    <div class="metric-label">
                        <i class="fas fa-dollar-sign metric-icon"></i>
                        Receita (MZN)
                    </div>
                    <div class="metric-value" id="totalReceita">-</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="metric-card">
                    <div class="metric-label">
                        <i class="fas fa-users metric-icon"></i>
                        Clientes
                    </div>
                    <div class="metric-value" id="totalClientes">-</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="metric-card">
                    <div class="metric-label">
                        <i class="fas fa-exclamation-circle metric-icon"></i>
                        Pendentes
                    </div>
                    <div class="metric-value" id="totalPendentes">-</div>
                </div>
            </div>
        </div>

        <!-- Próximas Reservas -->
        <div class="table-container">
            <div class="table-header">
                <div class="table-title">Próximas Reservas</div>
            </div>
            <div class="loading" id="loadingReservas">
                <div class="spinner-border" role="status">
                    <span class="visually-hidden">Carregando...</span>
                </div>
                <p>Carregando reservas...</p>
            </div>
            <div id="reservasTable" style="display: none;">
                <table class="table table-hover mb-0">
                    <thead style="background: #F6F8F7;">
                        <tr>
                            <th>Código</th>
                            <th>Cliente</th>
                            <th>Serviço</th>
                            <th>Data</th>
                            <th>Status</th>
                            <th>Ação</th>
                        </tr>
                    </thead>
                    <tbody id="reservasBody">
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script>
        const API_BASE = '/admin/api';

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

        // Carregar métricas
        async function loadMetrics() {
            try {
                const reservas = await fetch(API_BASE + '/reservas').then(r => r.json());
                const clientes = await fetch(API_BASE + '/clientes').then(r => r.json());
                const pagamentos = await fetch(API_BASE + '/pagamentos').then(r => r.json());

                document.getElementById('totalReservas').textContent = reservas.length || 0;
                document.getElementById('totalClientes').textContent = clientes.length || 0;
                
                const receita = reservas.reduce((sum, r) => sum + (r.precoTotal || 0), 0);
                document.getElementById('totalReceita').textContent = receita.toLocaleString('pt-BR');

                const pendentes = pagamentos.filter(p => p.status === 'pendente' || p.status === 'parcial').length;
                document.getElementById('totalPendentes').textContent = pendentes;

                // Carregar tabela de reservas
                loadReservas(reservas);
            } catch (error) {
                console.error('Erro ao carregar métricas:', error);
            }
        }

        function loadReservas(reservas) {
            const tbody = document.getElementById('reservasBody');
            const table = document.getElementById('reservasTable');
            const loading = document.getElementById('loadingReservas');

            if (reservas.length === 0) {
                loading.innerHTML = '<p class="text-muted">Nenhuma reserva encontrada</p>';
                return;
            }

            tbody.innerHTML = reservas.slice(0, 5).map(r => `
                <tr>
                    <td><strong>${r.codigo || 'N/A'}</strong></td>
                    <td>${r.nomeCliente || 'N/A'}</td>
                    <td>${r.servico || 'N/A'}</td>
                    <td>${new Date(r.data).toLocaleDateString('pt-BR') || 'N/A'}</td>
                    <td>
                        <span class="badge badge-${getStatusColor(r.estado)}">
                            ${r.estado || 'N/A'}
                        </span>
                    </td>
                    <td>
                        <a href="/admin/reservas?id=${r.id}" class="btn btn-sm btn-outline-primary">
                            <i class="fas fa-eye"></i>
                        </a>
                    </td>
                </tr>
            `).join('');

            loading.style.display = 'none';
            table.style.display = 'block';
        }

        function getStatusColor(status) {
            const colors = {
                'confirmada': 'success',
                'pendente': 'warning',
                'cancelada': 'danger',
                'em_analise': 'info',
            };
            return colors[status] || 'secondary';
        }

        function handleLogout(event) {
            event.preventDefault();
            fetch(API_BASE + '/auth/logout').then(() => {
                window.location.href = '/admin';
            });
        }

        // Carregar ao iniciar
        loadMetrics();
    </script>
</body>
</html>
