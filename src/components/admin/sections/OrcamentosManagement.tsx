import { useState, useEffect } from 'react';
import { Search, Plus, Eye, Edit, Trash2, Loader, AlertCircle } from 'lucide-react';
import { OrcamentoModal } from '../modals/OrcamentoModal';
import { orcamentosService } from '../../../lib/firebase-admin';
import type { Orcamento } from '../../../types/admin';

type FilterStatus = 'todos' | 'rascunho' | 'enviado' | 'aceito' | 'rejeitado';

export function OrcamentosManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('todos');
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    loadOrcamentos();
  }, [filterStatus]);

  const loadOrcamentos = async () => {
    try {
      setLoading(true);
      setError('');
      const filters = filterStatus === 'todos' ? {} : { status: filterStatus };
      const data = await orcamentosService.getAll(filters as any);
      setOrcamentos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar orçamentos');
    } finally {
      setLoading(false);
    }
  };

  const handleOrcamentoCreated = async (orcamento: Orcamento) => {
    await loadOrcamentos();
    setModalOpen(false);
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      rascunho: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Rascunho' },
      enviado: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Enviado' },
      aceito: { bg: 'bg-green-100', text: 'text-green-800', label: 'Aceito' },
      rejeitado: { bg: 'bg-red-100', text: 'text-red-800', label: 'Rejeitado' },
    };
    const badge = badges[status] || badges.rascunho;
    return <span className={`${badge.bg} ${badge.text} text-xs font-semibold px-3 py-1 rounded-full`}>{badge.label}</span>;
  };

  const isExpired = (dataValidade: Date | string) => {
    const expiry = dataValidade instanceof Date ? dataValidade : new Date(dataValidade);
    return expiry < new Date();
  };

  const filteredOrcamentos = orcamentos.filter((o) => {
    const matchSearch = 
      o.nomeCliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.codigoReferencia.includes(searchTerm) ||
      o.servicoSolicitado.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#132B27]">Gestão de Orçamentos</h1>
          <p className="text-[#4B5F5A] mt-1">Etapa 4: Orçamentos criados e gerenciamento</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Novo Orçamento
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

        {/* Filtros de Status */}
        <div className="flex flex-wrap gap-2">
          {(['todos', 'rascunho', 'enviado', 'aceito', 'rejeitado'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === status
                  ? 'bg-[#3E7F5B] text-white'
                  : 'bg-[#F6F8F7] text-[#4B5F5A] hover:bg-[#DCE5E1]'
              }`}
            >
              {status === 'todos' ? 'Todos' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] overflow-hidden">
        {loading ? (
          <div className="p-8 flex items-center justify-center gap-2 text-[#4B5F5A]">
            <Loader className="w-5 h-5 animate-spin" />
            Carregando orçamentos...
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
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Pessoas</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Total</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Válido até</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5E1]">
                {filteredOrcamentos.length > 0 ? (
                  filteredOrcamentos.map((orcamento) => (
                    <tr
                      key={orcamento.id}
                      className={`hover:bg-[#F6F8F7] transition-colors ${
                        isExpired(orcamento.dataValidade) && orcamento.status === 'rascunho' ? 'bg-red-50' : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="font-semibold text-[#132B27]">{orcamento.codigoReferencia}</span>
                      </td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{orcamento.nomeCliente}</td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{orcamento.servicoSolicitado}</td>
                      <td className="px-6 py-4 text-[#4B5F5A]">{orcamento.numeroDePessoas}</td>
                      <td className="px-6 py-4 text-[#4B5F5A] font-semibold">{orcamento.precoTotal} MZN</td>
                      <td className="px-6 py-4 text-[#4B5F5A]">
                        {orcamento.dataValidade?.toLocaleDateString('pt-BR') || '-'}
                        {isExpired(orcamento.dataValidade) && (
                          <span className="text-red-600 text-xs font-semibold ml-2">(Expirado)</span>
                        )}
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(orcamento.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
                            title="Visualizar"
                          >
                            <Eye className="w-4 h-4 text-[#3E7F5B]" />
                          </button>
                          <button
                            className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit className="w-4 h-4 text-[#4B5F5A]" />
                          </button>
                          <button
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Deletar"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-[#4B5F5A]">
                      Nenhum orçamento encontrado
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      <OrcamentoModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleOrcamentoCreated}
      />
    </div>
  );
}
