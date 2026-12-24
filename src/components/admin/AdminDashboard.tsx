import { useState } from 'react';
import { LogOut, Bell, Settings, Menu, X } from 'lucide-react';
import { ReservationsManagement } from './sections/ReservationsManagement';
import { ClientsManagement } from './sections/ClientsManagement';
import { PaymentsManagement } from './sections/PaymentsManagement';
import { OrcamentosManagement } from './sections/OrcamentosManagement';
import { DashboardMetrics } from './sections/DashboardMetrics';

type AdminSection = 'dashboard' | 'reservas' | 'clientes' | 'pagamentos' | 'orcamentos' | 'servicos' | 'relatorios';

interface AdminDashboardProps {
  onLogout: () => void;
  adminEmail: string;
}

export function AdminDashboard({ onLogout, adminEmail }: AdminDashboardProps) {
  const [currentSection, setCurrentSection] = useState<AdminSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(0);

  const menuItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: '📊' },
    { id: 'reservas' as const, label: 'Reservas', icon: '📋' },
    { id: 'orcamentos' as const, label: 'Orçamentos', icon: '📄' },
    { id: 'clientes' as const, label: 'Clientes', icon: '👥' },
    { id: 'pagamentos' as const, label: 'Pagamentos', icon: '💳' },
    { id: 'servicos' as const, label: 'Serviços', icon: '🎫' },
    { id: 'relatorios' as const, label: 'Relatórios', icon: '📈' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F8F7]">
      {/* Header */}
      <header className="bg-white border-b border-[#DCE5E1] sticky top-0 z-30">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          {/* Logo e Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-[#132B27]" />
              ) : (
                <Menu className="w-6 h-6 text-[#132B27]" />
              )}
            </button>
            <h1 className="text-xl font-bold text-[#132B27]">
              <span className="text-[#3E7F5B]">Famba</span> Admin
            </h1>
          </div>

          {/* Direita - Notificações e Perfil */}
          <div className="flex items-center gap-4">
            {/* Notificações */}
            <button className="relative p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors">
              <Bell className="w-6 h-6 text-[#4B5F5A]" />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            {/* Configurações */}
            <button className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors">
              <Settings className="w-6 h-6 text-[#4B5F5A]" />
            </button>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-[#132B27] hover:bg-[#F6F8F7] rounded-lg transition-colors text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-white border-r border-[#DCE5E1] transition-all duration-300 overflow-hidden lg:w-64`}
        >
          <nav className="p-6 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentSection(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors font-medium flex items-center gap-3 ${
                  currentSection === item.id
                    ? 'bg-[#3E7F5B] text-white'
                    : 'text-[#4B5F5A] hover:bg-[#F6F8F7]'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Info do Usuário */}
          <div className="p-6 mt-auto border-t border-[#DCE5E1]">
            <p className="text-xs text-[#4B5F5A] mb-1">Conectado como:</p>
            <p className="text-sm font-medium text-[#132B27] break-all">{adminEmail}</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Conteúdo por Seção */}
            {currentSection === 'dashboard' && <DashboardMetrics />}
            {currentSection === 'reservas' && <ReservationsManagement />}
            {currentSection === 'orcamentos' && <OrcamentosManagement />}
            {currentSection === 'clientes' && <ClientsManagement />}
            {currentSection === 'pagamentos' && <PaymentsManagement />}
            {currentSection === 'servicos' && (
              <div className="bg-white rounded-xl p-6 border border-[#DCE5E1]">
                <h2 className="text-2xl font-bold text-[#132B27] mb-4">Gestão de Serviços</h2>
                <p className="text-[#4B5F5A]">Em desenvolvimento...</p>
              </div>
            )}
            {currentSection === 'relatorios' && (
              <div className="bg-white rounded-xl p-6 border border-[#DCE5E1]">
                <h2 className="text-2xl font-bold text-[#132B27] mb-4">Relatórios</h2>
                <p className="text-[#4B5F5A]">Em desenvolvimento...</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
