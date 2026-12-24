import { useState, useEffect } from 'react';
import { Search, Plus, Eye, Edit, Trash2, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { ReservationDetailModal } from '../modals/ReservationDetailModal';
import { reservasService, pagamentosService } from '../../../lib/firebase-admin';
import type { Reserva, ReservationState } from '../../../types/admin';

type FilterState = 'todas' | 'solicitada' | 'em_analise' | 'pre_reservada' | 'aguardando_pagamento' | 'confirmada' | 'em_execucao' | 'concluida' | 'cancelada';

export function ReservationsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState<FilterState>('todas');
  const [reservations, setReservations] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedReservation, setSelectedReservation] = useState<Reserva | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  // Carregar reservas ao montar componente
  useEffect(() => {
    loadReservations();
  }, [filterState]);

  const loadReservations = async () => {
    try {
      setLoading(true);
      setError('');
      const filters = filterState === 'todas' ? {} : { estado: filterState as ReservationState };
      const data = await reservasService.getAll(filters);
      setReservations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar reservas');
    } finally {
      setLoading(false);
    }
  };

  const handleStateChange = async (reservaId: string, newState: ReservationState) => {
    try {
      await reservasService.changeState(reservaId, newState);
      await loadReservations();
      // Atualizar selecionado se for o mesmo
      if (selectedReservation?.id === reservaId) {
        const updated = await reservasService.getById(reservaId);
        setSelectedReservation(updated);
      }
    } catch (err) {
      throw err;
    }
  };

  const handlePaymentRegistered = async (reservaId: string) => {
    try {
      await reservasService.changeState(reservaId, 'aguardando_pagamento');
      await loadReservations();
      if (selectedReservation?.id === reservaId) {
        const updated = await reservasService.getById(reservaId);
        setSelectedReservation(updated);
      }
    } catch (err) {
      throw err;
    }
  };

  const getStatusBadge = (estado: ReservationState) => {
    const badges: Record<ReservationState, { bg: string; text: string; label: string }> = {
      solicitada: { bg: 'bg-blue-50', text: 'text-blue-700', label: 'Solicitada' },
      em_analise: { bg: 'bg-yellow-50', text: 'text-yellow-700', label: 'Em Análise' },
      pre_reservada: { bg: 'bg-purple-50', text: 'text-purple-700', label: 'Pré-reservada' },
      aguardando_pagamento: { bg: 'bg-orange-50', text: 'text-orange-700', label: 'Aguardando Pagamento' },
      confirmada: { bg: 'bg-green-50', text: 'text-green-700', label: 'Confirmada' },
      em_execucao: { bg: 'bg-cyan-50', text: 'text-cyan-700', label: 'Em Execução' },
      concluida: { bg: 'bg-gray-50', text: 'text-gray-700', label: 'Concluída' },
      cancelada: { bg: 'bg-red-50', text: 'text-red-700', label: 'Cancelada' },
    };
    const badge = badges[estado];
    return (
      <span className={`${badge.bg} ${badge.text} text-xs font-semibold px-3 py-1 rounded-full`}>
        {badge.label}
      </span>
    );
  };
  const getPaymentBadge = (status: string) => {
    const badges: Record<string, string> = {
      pago: 'bg-green-100 text-green-700',
      parcial: 'bg-yellow-100 text-yellow-700',
      nao_pago: 'bg-red-100 text-red-700',
      pendente: 'bg-red-100 text-red-700',
      atrasado: 'bg-red-200 text-red-900',
      cancelado: 'bg-gray-100 text-gray-700',
    };
    return badges[status] || 'bg-gray-100 text-gray-700';
  };

  const getPaymentLabel = (status: string) => {
    const labels: Record<string, string> = {
      pago: 'Pago',
      parcial: 'Parcial',
      nao_pago: 'Não Pago',
      pendente: 'Pendente',
      atrasado: 'Atrasado',
      cancelado: 'Cancelado',
    };
    return labels[status] || status;
  };

  const filteredReservations = reservations.filter((r) => {
    const matchSearch = r.nomeCliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.codigo.includes(searchTerm) ||
      r.servico.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#132B27]">Gestão de Reservas</h1>
          <p className="text-[#4B5F5A] mt-1">Total: {reservations.length} reservas</p>
        </div>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Nova Reserva
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] p-4 space-y-4">
        {/* Busca */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4B5F5A]" />
          <input
            type="text"
            placeholder="Buscar por cliente, código ou serviço..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
          />
        </div>

        {/* Filtros de Estado */}
        <div className="flex flex-wrap gap-2">
          {(['todas', 'solicitada', 'em_analise', 'pre_reservada', 'aguardando_pagamento', 'confirmada', 'em_execucao', 'concluida', 'cancelada'] as FilterState[]).map(
            (state) => (
              <button
                key={state}
                onClick={() => setFilterState(state)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterState === state
                    ? 'bg-[#3E7F5B] text-white'
                    : 'bg-[#F6F8F7] text-[#4B5F5A] hover:bg-[#DCE5E1]'
                }`}
              >
                {state === 'todas' ? 'Todas' : getStatusBadge(state as ReservationState).props.children}
              </button>
            )
          )}
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] overflow-hidden">
        {loading ? (
          <div className="p-8 flex items-center justify-center gap-2 text-[#4B5F5A]">
            <Loader className="w-5 h-5 animate-spin" />
            Carregando reservas...
          </div>
        ) : error ? (
          <div className="p-8">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F6F8F7] border-b border-[#DCE5E1]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Código</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Cliente</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Serviço</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Data</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Pessoas</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Valor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Pagamento</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Estado</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5E1]">
                {filteredReservations.length > 0 ? (
                  filteredReservations.map((reservation) => (
                    <tr key={reservation.id} className="hover:bg-[#F6F8F7] transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold text-[#132B27]">{reservation.codigo}</span>
                      </td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{reservation.nomeCliente}</td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{reservation.servico}</td>
                      <td className="px-6 py-4 text-[#4B5F5A]">
                        {reservation.data?.toLocaleDateString('pt-BR') || '-'}
                      </td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{reservation.numeroDePessoas}</td>
                      <td className="px-6 py-4 text-[#4B5F5A] font-semibold">{reservation.precoTotal} MZN</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getPaymentBadge(reservation.pagamento.status)}`}>
                          {getPaymentLabel(reservation.pagamento.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(reservation.estado)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedReservation(reservation);
                              setModalOpen(true);
                            }}
                            className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
                            title="Visualizar"
                          >
                            <Eye className="w-4 h-4 text-[#3E7F5B]" />
                          </button>
                          <button className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors" title="Editar">
                            <Edit className="w-4 h-4 text-[#4B5F5A]" />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Deletar">
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="px-6 py-8 text-center text-[#4B5F5A]">
                      Nenhuma reserva encontrada
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Detalhes */}
      <ReservationDetailModal
        open={modalOpen}
        reservation={selectedReservation}
        onClose={() => setModalOpen(false)}
        onStateChange={handleStateChange}
        onPaymentRegistered={handlePaymentRegistered}
      />
    </div>
  );
}
