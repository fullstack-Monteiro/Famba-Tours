<?php $pageTitle = 'Pagamentos'; ?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Famba Tours - Gestão de Pagamentos</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/admin/css/responsive.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #F6F8F7; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .sidebar { background: white; border-right: 1px solid #DCE5E1; min-height: 100vh; padding: 20px 0; position: fixed; left: 0; top: 0; width: 250px; overflow-y: auto; }
        .sidebar-logo { padding: 20px; border-bottom: 1px solid #DCE5E1; margin-bottom: 20px; font-size: 18px; font-weight: bold; color: #132B27; }
        .sidebar-logo .accent { color: #3E7F5B; }
        .nav-link { color: #4B5F5A; padding: 12px 20px; border-left: 3px solid transparent; transition: all 0.3s; display: block; text-decoration: none; }
        .nav-link:hover { background: #F0F3F1; border-left-color: #3E7F5B; color: #3E7F5B; }
        .nav-link.active { background: #EBF3F0; border-left-color: #3E7F5B; color: #3E7F5B; font-weight: 600; }
        .nav-section { padding: 10px 0; border-bottom: 1px solid #DCE5E1; }
        .nav-section-title { padding: 10px 20px; font-size: 12px; font-weight: 700; color: #8B9E99; text-transform: uppercase; }
        .nav-logout { padding: 20px; border-top: 1px solid #DCE5E1; }
        .btn-logout { background: #E63946; border: none; color: white; padding: 10px 20px; border-radius: 6px; width: 100%; cursor: pointer; font-weight: 600; }
        .header { background: white; border-bottom: 1px solid #DCE5E1; padding: 20px 30px; margin-left: 250px; display: flex; justify-content: space-between; align-items: center; }
        .header-title h1 { font-size: 28px; color: #132B27; margin: 0; }
        .header-user { display: flex; align-items: center; gap: 15px; }
        .user-avatar { width: 40px; height: 40px; background: #3E7F5B; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; }
        .main-content { margin-left: 250px; padding: 30px; }
        .content-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; flex-wrap: wrap; gap: 15px; }
        .btn-primary-custom { background: #3E7F5B; border: none; color: white; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
        .filters { background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; gap: 15px; flex-wrap: wrap; }
        .filter-search { flex: 1; min-width: 250px; }
        .filter-search input { width: 100%; padding: 10px 15px; border: 1px solid #DCE5E1; border-radius: 6px; font-size: 14px; }
        .filter-status { min-width: 150px; }
        .filter-status select { width: 100%; padding: 10px 15px; border: 1px solid #DCE5E1; border-radius: 6px; font-size: 14px; }
        .table-container { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        table { width: 100%; border-collapse: collapse; }
        thead { background: #F0F3F1; border-bottom: 2px solid #DCE5E1; }
        th { padding: 15px; text-align: left; font-weight: 600; color: #4B5F5A; font-size: 14px; }
        td { padding: 15px; border-bottom: 1px solid #DCE5E1; }
        tbody tr:hover { background: #F9FAFB; }
        .badge { display: inline-block; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .badge-pendente { background: #FEE4E2; color: #D97706; }
        .badge-pago { background: #ECFDF5; color: #059669; }
        .badge-refundado { background: #FEE2E2; color: #DC2626; }
        .badge-dinheiro { background: #FEF3C7; color: #92400E; }
        .badge-online { background: #E0F2FE; color: #0284C7; }
        .btn-action { padding: 6px 12px; border: none; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 5px; }
        .btn-view { background: #E0F2FE; color: #0284C7; }
        .btn-delete { background: #FEE2E2; color: #DC2626; }
        .empty-state { text-align: center; padding: 60px 20px; color: #8B9E99; }
        .empty-state i { font-size: 48px; margin-bottom: 15px; display: block; }
        .modal { display: none; position: fixed; z-index: 1000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); align-items: center; justify-content: center; }
        .modal.show { display: flex; }
        .modal-content { background: white; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); max-width: 600px; width: 90%; max-height: 90vh; overflow-y: auto; }
        .modal-header { padding: 20px; border-bottom: 1px solid #DCE5E1; display: flex; justify-content: space-between; align-items: center; }
        .modal-header h2 { margin: 0; font-size: 20px; color: #132B27; }
        .modal-close { background: none; border: none; font-size: 24px; cursor: pointer; color: #8B9E99; }
        .modal-body { padding: 20px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #4B5F5A; font-size: 14px; }
        .form-group input, .form-group select { width: 100%; padding: 10px 15px; border: 1px solid #DCE5E1; border-radius: 6px; font-size: 14px; font-family: inherit; }
        .modal-footer { padding: 20px; border-top: 1px solid #DCE5E1; display: flex; gap: 10px; justify-content: flex-end; }
        .btn-cancel { background: #F0F3F1; color: #4B5F5A; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
        .btn-save { background: #3E7F5B; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: 600; }
        .hamburger { display: none; background: none; border: none; font-size: 24px; cursor: pointer; color: #132B27; padding: 10px; }
        .sidebar.mobile-open { left: 0; }
        .sidebar-overlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 99; }
        .sidebar-overlay.show { display: block; }
        @media (max-width: 768px) {
            .hamburger { display: block; }
            .sidebar { transform: translateX(-100%); transition: transform 0.3s ease; z-index: 101; width: 220px; }
            .sidebar.mobile-open { transform: translateX(0); }
            .header { margin-left: 0; display: flex; justify-content: space-between; align-items: center; gap: 15px; }
            .main-content { margin-left: 0; padding: 20px; }
            table { font-size: 12px; }
            th, td { padding: 10px; }
        }
        @media (max-width: 480px) {
            .sidebar { width: 200px; }
            .main-content { padding: 15px; }
            .header { padding: 10px 15px; }
            .header-title h1 { font-size: 16px; }
            table { font-size: 11px; }
        }
    </style>
</head>
<body>
    <div class="sidebar">
        <div class="sidebar-logo">Famba<span class="accent">Tours</span></div>
        <div class="nav-section">
            <div class="nav-section-title">Principal</div>
            <a href="dashboard" class="nav-link"><i class="fas fa-chart-line"></i> Dashboard</a>
        </div>
        <div class="nav-section">
            <div class="nav-section-title">Gestão</div>
            <a href="orcamentos" class="nav-link"><i class="fas fa-file-invoice-dollar"></i> Orçamentos</a>
            <a href="reservas" class="nav-link"><i class="fas fa-calendar-check"></i> Reservas</a>
            <a href="clientes" class="nav-link"><i class="fas fa-users"></i> Clientes</a>
            <a href="pagamentos" class="nav-link active"><i class="fas fa-credit-card"></i> Pagamentos</a>
        </div>
        <div class="nav-logout">
            <button class="btn-logout" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Sair</button>
        </div>
    </div>

    <div class="sidebar-overlay" onclick="toggleSidebar()"></div>

    <div class="header">
        <button class="hamburger" onclick="toggleSidebar()"><i class="fas fa-bars"></i></button>
        <div class="header-title"><h1><i class="fas fa-credit-card"></i> Pagamentos</h1></div>
        <div class="header-user">
            <div class="user-avatar">A</div>
            <span><?php echo $_SESSION['admin_email'] ?? 'Admin'; ?></span>
        </div>
    </div>

    <div class="main-content">
        <div class="content-header">
            <div><p style="color: #8B9E99; margin: 0;">Total de pagamentos: <strong id="totalPagamentos">0</strong></p></div>
            <button class="btn-primary-custom" onclick="abrirModalCriar()"><i class="fas fa-plus"></i> Novo Pagamento</button>
        </div>

        <div class="filters">
            <div class="filter-search">
                <input type="text" id="searchInput" placeholder="Buscar por código, cliente ou reserva..." onkeyup="filtrarTabela()">
            </div>
            <div class="filter-status">
                <select id="filterStatus" onchange="filtrarTabela()">
                    <option value="">Todos os status</option>
                    <option value="pendente">Pendente</option>
                    <option value="pago">Pago</option>
                    <option value="refundado">Refundado</option>
                </select>
            </div>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Código</th>
                        <th>Reserva</th>
                        <th>Valor</th>
                        <th>Método</th>
                        <th>Status</th>
                        <th>Data</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody id="tabelaPagamentos">
                    <tr><td colspan="7" class="empty-state"><i class="fas fa-inbox"></i><p>Carregando pagamentos...</p></td></tr>
                </tbody>
            </table>
        </div>
    </div>

    <div id="modalPagamento" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle">Novo Pagamento</h2>
                <button class="modal-close" onclick="fecharModal()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Código</label>
                    <input type="text" id="codigo" placeholder="PAG-2026-001" required>
                </div>
                <div class="form-group">
                    <label>Reserva</label>
                    <input type="text" id="reserva" placeholder="RES-2026-001" required>
                </div>
                <div class="form-group">
                    <label>Valor (MZN)</label>
                    <input type="number" id="valor" placeholder="1000.00" step="0.01" required>
                </div>
                <div class="form-group">
                    <label>Método</label>
                    <select id="metodo" required>
                        <option value="dinheiro">Dinheiro</option>
                        <option value="online">Online</option>
                        <option value="transferencia">Transferência</option>
                        <option value="outro">Outro</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="status" required>
                        <option value="pendente">Pendente</option>
                        <option value="pago">Pago</option>
                        <option value="refundado">Refundado</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Data</label>
                    <input type="date" id="data" required>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                <button class="btn-save" onclick="salvarPagamento()">Salvar</button>
            </div>
        </div>
    </div>

    <script>
        let pagamentosData = [];
        let edicaoId = null;

        function toggleSidebar() {
            const sidebar = document.querySelector('.sidebar');
            const overlay = document.querySelector('.sidebar-overlay');
            sidebar.classList.toggle('mobile-open');
            overlay.classList.toggle('show');
        }

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    toggleSidebar();
                }
            });
        });

        function carregarPagamentos() {
            fetch('/admin/api/pagamentos')
                .then(r => r.json())
                .then(d => { pagamentosData = Array.isArray(d) ? d : []; renderizarTabela(); })
                .catch(() => { pagamentosData = []; renderizarTabela(); });
        }

        function renderizarTabela() {
            const tbody = document.getElementById('tabelaPagamentos');
            const total = document.getElementById('totalPagamentos');
            if (pagamentosData.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><i class="fas fa-inbox"></i><p>Nenhum pagamento encontrado</p></td></tr>';
                total.textContent = '0';
                return;
            }
            tbody.innerHTML = pagamentosData.map(p => `
                <tr>
                    <td data-label="Código"><strong>${p.codigo || '-'}</strong></td>
                    <td data-label="Reserva">${p.reserva || '-'}</td>
                    <td data-label="Valor">MZN ${(p.valor || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                    <td data-label="Método"><span class="badge badge-${p.metodo}">${p.metodo || '-'}</span></td>
                    <td data-label="Status"><span class="badge badge-${p.status}">${p.status || '-'}</span></td>
                    <td data-label="Data">${p.data || '-'}</td>
                    <td data-label="Ações"><div class="actions">
                        <button class="btn-action btn-view" onclick="editarPagamento('${p.id}')"><i class="fas fa-edit"></i> Editar</button>
                        <button class="btn-action btn-delete" onclick="deletarPagamento('${p.id}')"><i class="fas fa-trash"></i></button>
                    </div></td>
                </tr>
            `).join('');
            total.textContent = pagamentosData.length;
        }

        function abrirModalCriar() {
            edicaoId = null;
            document.getElementById('modalTitle').textContent = 'Novo Pagamento';
            document.getElementById('codigo').value = '';
            document.getElementById('reserva').value = '';
            document.getElementById('valor').value = '';
            document.getElementById('metodo').value = 'dinheiro';
            document.getElementById('status').value = 'pendente';
            document.getElementById('data').value = new Date().toISOString().split('T')[0];
            document.getElementById('modalPagamento').classList.add('show');
        }

        function editarPagamento(id) {
            const pag = pagamentosData.find(p => p.id === id);
            if (!pag) return;
            edicaoId = id;
            document.getElementById('modalTitle').textContent = 'Editar Pagamento';
            document.getElementById('codigo').value = pag.codigo || '';
            document.getElementById('reserva').value = pag.reserva || '';
            document.getElementById('valor').value = pag.valor || '';
            document.getElementById('metodo').value = pag.metodo || 'dinheiro';
            document.getElementById('status').value = pag.status || 'pendente';
            document.getElementById('data').value = pag.data || '';
            document.getElementById('modalPagamento').classList.add('show');
        }

        function fecharModal() {
            document.getElementById('modalPagamento').classList.remove('show');
        }

        function salvarPagamento() {
            const data = {
                codigo: document.getElementById('codigo').value,
                reserva: document.getElementById('reserva').value,
                valor: parseFloat(document.getElementById('valor').value),
                metodo: document.getElementById('metodo').value,
                status: document.getElementById('status').value,
                data: document.getElementById('data').value
            };
            const method = edicaoId ? 'PUT' : 'POST';
            const url = edicaoId ? `/admin/api/pagamentos/${edicaoId}` : '/admin/api/pagamentos';
            fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(r => r.json())
            .then(res => {
                if (res.id) { carregarPagamentos(); fecharModal(); }
            })
            .catch(e => console.error('Erro:', e));
        }

        function deletarPagamento(id) {
            if (!confirm('Deletar este pagamento?')) return;
            fetch(`/admin/api/pagamentos/${id}`, { method: 'DELETE' })
                .then(r => r.json())
                .then(() => carregarPagamentos())
                .catch(e => console.error('Erro:', e));
        }

        function filtrarTabela() {
            const search = document.getElementById('searchInput').value.toLowerCase();
            const status = document.getElementById('filterStatus').value;
            const tbody = document.getElementById('tabelaPagamentos');
            const filtrados = pagamentosData.filter(p => {
                const matchSearch = (p.codigo || '').toLowerCase().includes(search) || (p.reserva || '').toLowerCase().includes(search);
                const matchStatus = !status || p.status === status;
                return matchSearch && matchStatus;
            });
            if (filtrados.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><i class="fas fa-search"></i><p>Nenhum pagamento encontrado</p></td></tr>';
                return;
            }
            tbody.innerHTML = filtrados.map(p => `
                <tr>
                    <td><strong>${p.codigo || '-'}</strong></td>
                    <td>${p.reserva || '-'}</td>
                    <td>MZN ${(p.valor || 0).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                    <td><span class="badge badge-${p.metodo}">${p.metodo || '-'}</span></td>
                    <td><span class="badge badge-${p.status}">${p.status || '-'}</span></td>
                    <td>${p.data || '-'}</td>
                    <td><div class="actions">
                        <button class="btn-action btn-view" onclick="editarPagamento('${p.id}')"><i class="fas fa-edit"></i> Editar</button>
                        <button class="btn-action btn-delete" onclick="deletarPagamento('${p.id}')"><i class="fas fa-trash"></i></button>
                    </div></td>
                </tr>
            `).join('');
        }

        function logout() {
            fetch('/admin/api/auth/logout')
                .then(() => window.location.href = '/admin/')
                .catch(e => console.error('Erro:', e));
        }

        carregarPagamentos();
        setInterval(carregarPagamentos, 30000);
    </script>
</body>
</html>
