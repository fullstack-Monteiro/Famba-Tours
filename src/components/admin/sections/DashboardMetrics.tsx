import { useState, useEffect } from 'react';
import { TrendingUp, Users, DollarSign, AlertCircle, Loader } from 'lucide-react';
import { reservasService, clientsService, avaliacoesService } from '../../../lib/firebase-admin';
import type { Reserva } from '../../../types/admin';

interface MetricCard {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  color: string;
}

export function DashboardMetrics() {
  const [loading, setLoading] = useState(true);
  const [reservations, setReservations] = useState<Reserva[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [upcomingReservations, setUpcomingReservations] = useState<Reserva[]>([]);
  const [pendingPayments, setPendingPayments] = useState<Reserva[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const reservasData = await reservasService.getAll();
      const clientesData = await clientsService.getAll();
      
      setReservations(reservasData);
      setClients(clientesData);

      // Filtrar reservas próximas
      const now = new Date();
      const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const upcoming = reservasData.filter(r => {
        const resDate = r.data instanceof Date ? r.data : new Date(r.data);
        return resDate >= now && resDate <= nextWeek;
      }).sort((a, b) => {
        const dateA = a.data instanceof Date ? a.data : new Date(a.data);
        const dateB = b.data instanceof Date ? b.data : new Date(b.data);
        return dateA.getTime() - dateB.getTime();
      });
      setUpcomingReservations(upcoming);

      // Filtrar pagamentos pendentes
      const pending = reservasData.filter(r => 
        r.pagamento.status === 'pendente' || 
        r.pagamento.status === 'parcial' ||
        r.pagamento.status === 'atrasado'
      );
      setPendingPayments(pending);
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calcular métricas
  const thisMonth = new Date();
  const startOfMonth = new Date(thisMonth.getFullYear(), thisMonth.getMonth(), 1);
  const reservasThisMonth = reservations.filter(r => {
    const resDate = r.data instanceof Date ? r.data : new Date(r.data);
    return resDate >= startOfMonth;
  }).length;

  const receivedPayments = reservations.reduce((sum, r) => sum + (r.pagamento.valorPago || 0), 0);
  const newClientsThisMonth = clients.filter(c => {
    const regDate = c.dataRegistro instanceof Date ? c.dataRegistro : new Date(c.dataRegistro);
    return regDate >= startOfMonth;
  }).length;

  const metricsData: MetricCard[] = [
    {
      label: 'Reservas (Este Mês)',
      value: reservasThisMonth,
      icon: <TrendingUp className="w-6 h-6" />,
      trend: `Total: ${reservations.length}`,
      color: 'bg-blue-50 border-blue-200',
    },
    {
      label: 'Receita Recebida',
      value: `${receivedPayments.toLocaleString('pt-BR')} MZN`,
      icon: <DollarSign className="w-6 h-6" />,
      trend: `De ${reservations.length} reservas`,
      color: 'bg-green-50 border-green-200',
    },
    {
      label: 'Clientes',
      value: clients.length,
      icon: <Users className="w-6 h-6" />,
      trend: `+${newClientsThisMonth} este mês`,
      color: 'bg-purple-50 border-purple-200',
    },
    {
      label: 'Pagamentos Pendentes',
      value: pendingPayments.length,
      icon: <AlertCircle className="w-6 h-6" />,
      trend: 'Requer atenção',
      color: 'bg-red-50 border-red-200',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-[#132B27]">Dashboard</h1>
        <p className="text-[#4B5F5A] mt-1">Visão geral do seu negócio</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 text-[#4B5F5A] py-8">
          <Loader className="w-5 h-5 animate-spin" />
          Carregando dados...
        </div>
      ) : (
        <>
          {/* Métricas Principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metricsData.map((metric, idx) => (
              <div
                key={idx}
                className={`${metric.color} border rounded-xl p-6 transition-transform hover:scale-105`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-white rounded-lg text-[#3E7F5B]">
                    {metric.icon}
                  </div>
                </div>
                <p className="text-[#4B5F5A] text-sm font-medium">{metric.label}</p>
                <p className="text-2xl font-bold text-[#132B27] mt-2">{metric.value}</p>
                {metric.trend && (
                  <p className="text-xs text-[#4B5F5A] mt-2">{metric.trend}</p>
                )}
              </div>
            ))}
          </div>

          {/* Duas Colunas - Reservas Pendentes e Pagamentos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Reservas Próximas 7 dias */}
            <div className="bg-white rounded-xl border border-[#DCE5E1] p-6">
              <h2 className="text-lg font-bold text-[#132B27] mb-4">
                Próximas Reservas (7 dias)
              </h2>
              <div className="space-y-3">
                {upcomingReservations.length > 0 ? (
                  upcomingReservations.slice(0, 5).map((reservation) => (
                    <div
                      key={reservation.id}
                      className="border border-[#DCE5E1] rounded-lg p-4 hover:bg-[#F6F8F7] transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-[#132B27]">{reservation.nomeCliente}</p>
                          <p className="text-sm text-[#4B5F5A]">{reservation.servico}</p>
                        </div>
                        <span className="bg-[#3E7F5B] text-white text-xs px-3 py-1 rounded-full">
                          {reservation.codigo}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-[#4B5F5A]">
                        <span>📅 {reservation.data?.toLocaleDateString('pt-BR') || '-'}</span>
                        <span>👥 {reservation.numeroDePessoas} pessoas</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-[#4B5F5A] text-sm">
                    Nenhuma reserva próxima
                  </div>
                )}
              </div>
            </div>

            {/* Pagamentos Vencidos */}
            <div className="bg-white rounded-xl border border-[#DCE5E1] p-6">
              <h2 className="text-lg font-bold text-[#132B27] mb-4">
                Pagamentos Pendentes
              </h2>
              <div className="space-y-3">
                {pendingPayments.length > 0 ? (
                  pendingPayments.slice(0, 5).map((reservation) => (
                    <div
                      key={reservation.id}
                      className="border border-red-200 rounded-lg p-4 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-[#132B27]">{reservation.nomeCliente}</p>
                          <p className="text-sm text-[#4B5F5A]">{reservation.servico}</p>
                        </div>
                        <span className={`text-white text-xs px-3 py-1 rounded-full ${
                          reservation.pagamento.status === 'atrasado'
                            ? 'bg-red-600'
                            : 'bg-orange-600'
                        }`}>
                          {reservation.pagamento.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-[#4B5F5A]">
                        <span>💳 {reservation.precoTotal} MZN</span>
                        <span>Saldo: {(reservation.precoTotal - reservation.pagamento.valorPago)} MZN</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-[#4B5F5A] text-sm">
                    Nenhum pagamento pendente
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Avaliações Recentes */}
          <div className="bg-white rounded-xl border border-[#DCE5E1] p-6">
            <h2 className="text-lg font-bold text-[#132B27] mb-4">
              Últimas Avaliações
            </h2>
            <div className="space-y-3">
              {reservations.filter(r => r.avaliacao).length > 0 ? (
                reservations
                  .filter(r => r.avaliacao)
                  .sort((a, b) => {
                    const dateA = a.avaliacao?.dataCriacao instanceof Date 
                      ? a.avaliacao.dataCriacao 
                      : new Date(a.avaliacao?.dataCriacao || 0);
                    const dateB = b.avaliacao?.dataCriacao instanceof Date
                      ? b.avaliacao.dataCriacao
                      : new Date(b.avaliacao?.dataCriacao || 0);
                    return dateB.getTime() - dateA.getTime();
                  })
                  .slice(0, 5)
                  .map((reservation) => (
                    <div
                      key={reservation.id}
                      className="border border-[#DCE5E1] rounded-lg p-4 hover:bg-[#F6F8F7] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-[#132B27]">{reservation.nomeCliente}</p>
                          <p className="text-sm text-[#4B5F5A]">
                            {reservation.servico} - Avaliado há{' '}
                            {reservation.avaliacao?.dataCriacao
                              ? Math.round(
                                  (Date.now() -
                                    (reservation.avaliacao.dataCriacao instanceof Date
                                      ? reservation.avaliacao.dataCriacao.getTime()
                                      : new Date(reservation.avaliacao.dataCriacao).getTime())) /
                                    (1000 * 60 * 60)
                                ) + 'h'
                              : '-'}
                          </p>
                        </div>
                        <div className="text-lg">
                          {'⭐'.repeat(Math.round(reservation.avaliacao?.avaliacaoQualidadePreco || 0))}
                        </div>
                      </div>
                      <p className="text-sm text-[#4B5F5A]">
                        {reservation.avaliacao?.aspectoParaMelhorar || 'Sem comentários'}
                      </p>
                    </div>
                  ))
              ) : (
                <div className="text-center py-4 text-[#4B5F5A] text-sm">
                  Nenhuma avaliação ainda
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
