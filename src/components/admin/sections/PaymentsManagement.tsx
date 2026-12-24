import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

type PaymentStatus = 'pago' | 'parcial' | 'pendente' | 'atrasado';

export function PaymentsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | 'todos'>('todos');

  const payments = [
    {
      id: '1',
      codigo: 'FT-2026-001',
      cliente: 'João Silva',
      valor: 2000,
      pago: 2000,
      status: 'pago' as PaymentStatus,
      metodo: 'Transferência Bancária',
      dataPagamento: '10/01/2026',
    },
    {
      id: '2',
      codigo: 'FT-2026-002',
      cliente: 'Maria Santos',
      valor: 1500,
      pago: 750,
      status: 'parcial' as PaymentStatus,
      metodo: 'MBWay',
      dataPagamento: '12/01/2026',
    },
    {
      id: '3',
      codigo: 'FT-2026-003',
      cliente: 'Carlos Monteiro',
      valor: 3000,
      pago: 0,
      status: 'atrasado' as PaymentStatus,
      metodo: '-',
      dataPagamento: '-',
    },
  ];

  const getStatusBadge = (status: PaymentStatus) => {
    const badges: Record<PaymentStatus, string> = {
      pago: 'bg-green-100 text-green-700',
      parcial: 'bg-yellow-100 text-yellow-700',
      pendente: 'bg-blue-100 text-blue-700',
      atrasado: 'bg-red-100 text-red-700',
    };
    const labels: Record<PaymentStatus, string> = {
      pago: 'Pago',
      parcial: 'Parcial',
      pendente: 'Pendente',
      atrasado: 'Atrasado',
    };
    return { className: badges[status], label: labels[status] };
  };

  const filteredPayments = payments.filter((p) => {
    const matchSearch = p.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.codigo.includes(searchTerm);
    const matchFilter = filterStatus === 'todos' || p.status === filterStatus;
    return matchSearch && matchFilter;
  });

  const totalValor = payments.reduce((sum, p) => sum + p.valor, 0);
  const totalPago = payments.reduce((sum, p) => sum + p.pago, 0);
  const totalPendente = totalValor - totalPago;

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#132B27]">Gestão de Pagamentos</h1>
          <p className="text-[#4B5F5A] mt-1">Rastreamento de transações</p>
        </div>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Registar Pagamento
        </button>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <p className="text-[#4B5F5A] text-sm font-medium">Total a Receber</p>
          <p className="text-2xl font-bold text-[#132B27] mt-2">{totalValor} MZN</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <p className="text-[#4B5F5A] text-sm font-medium">Recebido</p>
          <p className="text-2xl font-bold text-[#132B27] mt-2">{totalPago} MZN</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <p className="text-[#4B5F5A] text-sm font-medium">Pendente</p>
          <p className="text-2xl font-bold text-[#132B27] mt-2">{totalPendente} MZN</p>
        </div>
      </div>

      {/* Filtro */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4B5F5A]" />
          <input
            type="text"
            placeholder="Buscar por cliente ou código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['todos', 'pago', 'parcial', 'pendente', 'atrasado'] as (PaymentStatus | 'todos')[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status as PaymentStatus | 'todos')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === status
                  ? 'bg-[#3E7F5B] text-white'
                  : 'bg-[#F6F8F7] text-[#4B5F5A] hover:bg-[#DCE5E1]'
              }`}
            >
              {status === 'todos' ? 'Todos' : getStatusBadge(status as PaymentStatus).label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F6F8F7] border-b border-[#DCE5E1]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Código</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Cliente</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Valor</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Pago</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Método</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Data</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5E1]">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-[#F6F8F7] transition-colors">
                  <td className="px-6 py-4 font-semibold text-[#132B27]">{payment.codigo}</td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{payment.cliente}</td>
                  <td className="px-6 py-4 font-semibold text-[#132B27]">{payment.valor} MZN</td>
                  <td className="px-6 py-4 text-[#132B27]">{payment.pago} MZN</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusBadge(payment.status).className}`}>
                      {getStatusBadge(payment.status).label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{payment.metodo}</td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{payment.dataPagamento}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-[#3E7F5B]" />
                      </button>
                      <button className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-[#4B5F5A]" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
