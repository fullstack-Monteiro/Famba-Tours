import { useState } from 'react';
import { X, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';
import type { Reserva, ReservationState } from '../../../types/admin';

interface ReservationDetailModalProps {
  open: boolean;
  reservation: Reserva | null;
  onClose: () => void;
  onStateChange: (reservaId: string, newState: ReservationState) => Promise<void>;
  onPaymentRegistered: (reservaId: string) => Promise<void>;
}

const stateLabels: Record<ReservationState, { label: string; color: string }> = {
  solicitada: { label: 'Solicitada', color: 'bg-blue-100 text-blue-800' },
  em_analise: { label: 'Em Análise', color: 'bg-yellow-100 text-yellow-800' },
  pre_reservada: { label: 'Pré-reservada', color: 'bg-purple-100 text-purple-800' },
  aguardando_pagamento: { label: 'Aguardando Pagamento', color: 'bg-orange-100 text-orange-800' },
  confirmada: { label: 'Confirmada', color: 'bg-green-100 text-green-800' },
  em_execucao: { label: 'Em Execução', color: 'bg-cyan-100 text-cyan-800' },
  concluida: { label: 'Concluída', color: 'bg-gray-100 text-gray-800' },
  cancelada: { label: 'Cancelada', color: 'bg-red-100 text-red-800' },
};

// Fluxo válido de transições
const validTransitions: Record<ReservationState, ReservationState[]> = {
  solicitada: ['em_analise'],
  em_analise: ['pre_reservada'],
  pre_reservada: ['aguardando_pagamento'],
  aguardando_pagamento: ['confirmada'],
  confirmada: ['em_execucao'],
  em_execucao: ['concluida'],
  concluida: [],
  cancelada: [],
};

export function ReservationDetailModal({
  open,
  reservation,
  onClose,
  onStateChange,
  onPaymentRegistered,
}: ReservationDetailModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [paymentFormOpen, setPaymentFormOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    metodo: 'transferencia_bancaria' as const,
    valor: 0,
    comprovativo: '',
  });

  if (!open || !reservation) return null;

  const handleStateChange = async (newState: ReservationState) => {
    try {
      setLoading(true);
      setError('');
      await onStateChange(reservation.id, newState);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao mudar estado');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await onPaymentRegistered(reservation.id);
      setPaymentFormOpen(false);
      setPaymentForm({ metodo: 'transferencia_bancaria', valor: 0, comprovativo: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao registrar pagamento');
    } finally {
      setLoading(false);
    }
  };

  const nextStates = validTransitions[reservation.estado];

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`fixed right-0 top-0 h-screen w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto transform transition-transform ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#DCE5E1] px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#132B27]">Detalhes da Reserva</h2>
            <p className="text-sm text-[#4B5F5A] mt-1">Código: {reservation.codigo}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-[#4B5F5A]" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Estado Atual */}
          <div>
            <h3 className="text-lg font-semibold text-[#132B27] mb-3">Estado Atual</h3>
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-lg font-semibold ${stateLabels[reservation.estado].color}`}>
                {stateLabels[reservation.estado].label}
              </span>
              {nextStates.length > 0 && (
                <>
                  <ChevronRight className="w-5 h-5 text-[#4B5F5A]" />
                  <div className="flex flex-wrap gap-2">
                    {nextStates.map((state) => (
                      <button
                        key={state}
                        onClick={() => handleStateChange(state)}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg font-semibold bg-[#3E7F5B] text-white hover:bg-[#316649] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {stateLabels[state].label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Informações do Cliente */}
          <div className="bg-[#F6F8F7] rounded-lg p-4">
            <h3 className="text-lg font-semibold text-[#132B27] mb-3">Cliente</h3>
            <div className="space-y-2">
              <p>
                <span className="text-[#4B5F5A]">Nome:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.nomeCliente}</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Email:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.clienteId}</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Número de Pessoas:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.numeroDePessoas}</span>
              </p>
            </div>
          </div>

          {/* Serviço */}
          <div className="bg-[#F6F8F7] rounded-lg p-4">
            <h3 className="text-lg font-semibold text-[#132B27] mb-3">Serviço</h3>
            <div className="space-y-2">
              <p>
                <span className="text-[#4B5F5A]">Tipo:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.servico}</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Data:</span>{' '}
                <span className="font-semibold text-[#132B27]">
                  {reservation.data?.toLocaleDateString('pt-BR') || '-'}
                </span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Itinerário:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.itinerario}</span>
              </p>
            </div>
          </div>

          {/* Serviços Incluídos/Excluídos */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-green-900 mb-2">Incluídos</h4>
              <ul className="space-y-1 text-sm">
                {reservation.servicosIncluidos.map((s, i) => (
                  <li key={i} className="text-green-800 flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <h4 className="font-semibold text-red-900 mb-2">Não Incluídos</h4>
              <ul className="space-y-1 text-sm">
                {reservation.servicosNaoIncluidos.map((s, i) => (
                  <li key={i} className="text-red-800">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pagamento */}
          <div className="bg-[#F6F8F7] rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-[#132B27]">Pagamento</h3>
              {reservation.estado === 'pre_reservada' && (
                <button
                  onClick={() => setPaymentFormOpen(!paymentFormOpen)}
                  className="px-3 py-1 bg-[#3E7F5B] text-white rounded-lg text-sm hover:bg-[#316649] transition-colors"
                >
                  Registrar Pagamento
                </button>
              )}
            </div>

            <div className="space-y-2">
              <p>
                <span className="text-[#4B5F5A]">Valor Total:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.precoTotal} MZN</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Status:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.pagamento.status}</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Valor Pago:</span>{' '}
                <span className="font-semibold text-[#132B27]">{reservation.pagamento.valorPago} MZN</span>
              </p>
              <p>
                <span className="text-[#4B5F5A]">Saldo:</span>{' '}
                <span className="font-semibold text-[#132B27]">
                  {(reservation.precoTotal - reservation.pagamento.valorPago)} MZN
                </span>
              </p>
            </div>

            {/* Formulário de Pagamento */}
            {paymentFormOpen && (
              <form onSubmit={handlePaymentSubmit} className="mt-4 p-4 bg-white rounded-lg border border-[#DCE5E1] space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Método de Pagamento
                  </label>
                  <select
                    value={paymentForm.metodo}
                    onChange={(e) => setPaymentForm({ ...paymentForm, metodo: e.target.value as any })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                  >
                    <option value="transferencia_bancaria">Transferência Bancária</option>
                    <option value="mbway">MBWay</option>
                    <option value="dinheiro">Dinheiro</option>
                    <option value="cheque">Cheque</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Valor Pago
                  </label>
                  <input
                    type="number"
                    value={paymentForm.valor}
                    onChange={(e) => setPaymentForm({ ...paymentForm, valor: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Comprovativo
                  </label>
                  <input
                    type="text"
                    value={paymentForm.comprovativo}
                    onChange={(e) => setPaymentForm({ ...paymentForm, comprovativo: e.target.value })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    placeholder="Referência do comprovativo"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setPaymentFormOpen(false)}
                    className="px-4 py-2 border border-[#DCE5E1] rounded-lg text-[#4B5F5A] hover:bg-[#F6F8F7] transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Registrando...' : 'Registrar'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Confirmação de Reserva (se confirmada) */}
          {reservation.confirmacaoReserva && (
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h3 className="text-lg font-semibold text-green-900 mb-3">Confirmação de Reserva</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Hora:</span> {reservation.confirmacaoReserva.hora}
                </p>
                <p>
                  <span className="font-semibold">Local de Encontro:</span>{' '}
                  {reservation.confirmacaoReserva.localEncontro}
                </p>
                <p>
                  <span className="font-semibold">Guia:</span>{' '}
                  {reservation.confirmacaoReserva.guiaResponsavel || '-'}
                </p>
                <p>
                  <span className="font-semibold">Contato de Emergência:</span>{' '}
                  {reservation.confirmacaoReserva.contatoEmergencia || '-'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
