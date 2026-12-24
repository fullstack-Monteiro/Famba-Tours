import { useState } from 'react';
import { X, Plus, Trash2, AlertCircle } from 'lucide-react';
import { orcamentosService } from '../../../lib/firebase-admin';
import type { Orcamento, PaymentMethod } from '../../../types/admin';

interface OrcamentoModalProps {
  open: boolean;
  clientId?: string;
  clientName?: string;
  onClose: () => void;
  onSuccess: (orcamento: Orcamento) => void;
}

export function OrcamentoModal({ open, clientId, clientName, onClose, onSuccess }: OrcamentoModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [servicosIncluidos, setServicosIncluidos] = useState<string[]>(['']);
  const [servicosNaoIncluidos, setServicosNaoIncluidos] = useState<string[]>(['']);
  const [formasPagamento, setFormasPagamento] = useState<PaymentMethod[]>(['transferencia_bancaria']);

  const [form, setForm] = useState({
    nomeCliente: clientName || '',
    numeroDePessoas: 1,
    data: new Date().toISOString().split('T')[0],
    servicoSolicitado: '',
    itinerario: '',
    precoPorPessoa: 0,
    prazoPraConfirmacao: 7,
    politicaCancelamento: '',
    telefone: '',
    email: '',
    whatsapp: '',
  });

  const precoTotal = form.numeroDePessoas * form.precoPorPessoa;

  const handleAddServico = (type: 'incluido' | 'nao_incluido') => {
    if (type === 'incluido') {
      setServicosIncluidos([...servicosIncluidos, '']);
    } else {
      setServicosNaoIncluidos([...servicosNaoIncluidos, '']);
    }
  };

  const handleRemoveServico = (type: 'incluido' | 'nao_incluido', index: number) => {
    if (type === 'incluido') {
      setServicosIncluidos(servicosIncluidos.filter((_, i) => i !== index));
    } else {
      setServicosNaoIncluidos(servicosNaoIncluidos.filter((_, i) => i !== index));
    }
  };

  const handleUpdateServico = (type: 'incluido' | 'nao_incluido', index: number, value: string) => {
    if (type === 'incluido') {
      const updated = [...servicosIncluidos];
      updated[index] = value;
      setServicosIncluidos(updated);
    } else {
      const updated = [...servicosNaoIncluidos];
      updated[index] = value;
      setServicosNaoIncluidos(updated);
    }
  };

  const togglePaymentMethod = (method: PaymentMethod) => {
    if (formasPagamento.includes(method)) {
      setFormasPagamento(formasPagamento.filter(m => m !== method));
    } else {
      setFormasPagamento([...formasPagamento, method]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação
    if (!form.nomeCliente || !form.servicoSolicitado || !form.itinerario) {
      setError('Preencha todos os campos obrigatórios');
      return;
    }

    if (formasPagamento.length === 0) {
      setError('Selecione ao menos uma forma de pagamento');
      return;
    }

    if (!form.email && !form.telefone) {
      setError('Forneça email ou telefone');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const dataValidade = new Date();
      dataValidade.setDate(dataValidade.getDate() + form.prazoPraConfirmacao);

      const orcamento: Omit<Orcamento, 'id'> = {
        codigoReferencia: `ORC-${Date.now()}`,
        nomeCliente: form.nomeCliente,
        numeroDePessoas: form.numeroDePessoas,
        numeroPessoas: form.numeroDePessoas,
        data: new Date(form.data),
        servicoSolicitado: form.servicoSolicitado,
        itinerario: form.itinerario,
        servicosIncluidos: servicosIncluidos.filter(s => s.trim()),
        servicosNaoIncluidos: servicosNaoIncluidos.filter(s => s.trim()),
        precoPorPessoa: form.precoPorPessoa,
        precoTotal,
        formasDePagamento: formasPagamento,
        prazoPraConfirmacao: form.prazoPraConfirmacao,
        politicaCancelamento: form.politicaCancelamento,
        contatos: {
          telefone: form.telefone,
          email: form.email,
          whatsapp: form.whatsapp,
        },
        dataCriacao: new Date(),
        dataValidade,
        status: 'rascunho',
      };

      const id = await orcamentosService.create(orcamento);
      onSuccess({ ...orcamento, id });
      setForm({
        nomeCliente: clientName || '',
        numeroDePessoas: 1,
        data: new Date().toISOString().split('T')[0],
        servicoSolicitado: '',
        itinerario: '',
        precoPorPessoa: 0,
        prazoPraConfirmacao: 7,
        politicaCancelamento: '',
        telefone: '',
        email: '',
        whatsapp: '',
      });
      setServicosIncluidos(['']);
      setServicosNaoIncluidos(['']);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar orçamento');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 h-screen w-full max-w-3xl bg-white shadow-2xl z-50 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#DCE5E1] px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#132B27]">Novo Orçamento (Etapa 4)</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F6F8F7] rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-[#4B5F5A]" />
          </button>
        </div>

        {/* Conteúdo */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Seção 1: Informações do Cliente */}
          <div className="bg-[#F6F8F7] rounded-lg p-4 border border-[#DCE5E1]">
            <h3 className="text-lg font-semibold text-[#132B27] mb-4">Informações do Cliente</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Nome do Cliente *
                </label>
                <input
                  type="text"
                  value={form.nomeCliente}
                  onChange={(e) => setForm({ ...form, nomeCliente: e.target.value })}
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                  placeholder="João Silva"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Nº de Pessoas *
                  </label>
                  <input
                    type="number"
                    value={form.numeroDePessoas}
                    onChange={(e) => setForm({ ...form, numeroDePessoas: parseInt(e.target.value) })}
                    min="1"
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Data da Atividade *
                  </label>
                  <input
                    type="date"
                    value={form.data}
                    onChange={(e) => setForm({ ...form, data: e.target.value })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Email do Cliente
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                  placeholder="email@example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    placeholder="+258 84 123 4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    placeholder="+258 84 123 4567"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Seção 2: Serviço */}
          <div className="bg-[#F6F8F7] rounded-lg p-4 border border-[#DCE5E1]">
            <h3 className="text-lg font-semibold text-[#132B27] mb-4">Serviço Solicitado</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Tipo de Serviço *
                </label>
                <input
                  type="text"
                  value={form.servicoSolicitado}
                  onChange={(e) => setForm({ ...form, servicoSolicitado: e.target.value })}
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                  placeholder="ex: Baía de Inhambane, City Tour, Safari"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Itinerário Detalhado *
                </label>
                <textarea
                  value={form.itinerario}
                  onChange={(e) => setForm({ ...form, itinerario: e.target.value })}
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B] min-h-24"
                  placeholder="Detalhe o itinerário passo a passo..."
                  required
                />
              </div>
            </div>
          </div>

          {/* Seção 3: Serviços Incluídos/Não Incluídos */}
          <div className="grid grid-cols-2 gap-4">
            {/* Incluídos */}
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Serviços Incluídos</h3>
              <div className="space-y-3">
                {servicosIncluidos.map((servico, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={servico}
                      onChange={(e) => handleUpdateServico('incluido', idx, e.target.value)}
                      className="flex-1 px-3 py-2 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                      placeholder="ex: Almoço incluído"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveServico('incluido', idx)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleAddServico('incluido')}
                  className="w-full px-3 py-2 border border-green-300 rounded-lg text-green-700 hover:bg-green-100 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar
                </button>
              </div>
            </div>

            {/* Não Incluídos */}
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <h3 className="text-lg font-semibold text-red-900 mb-4">Serviços NÃO Incluídos</h3>
              <div className="space-y-3">
                {servicosNaoIncluidos.map((servico, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={servico}
                      onChange={(e) => handleUpdateServico('nao_incluido', idx, e.target.value)}
                      className="flex-1 px-3 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                      placeholder="ex: Bebidas alcoólicas"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveServico('nao_incluido', idx)}
                      className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleAddServico('nao_incluido')}
                  className="w-full px-3 py-2 border border-red-300 rounded-lg text-red-700 hover:bg-red-100 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Adicionar
                </button>
              </div>
            </div>
          </div>

          {/* Seção 4: Preços */}
          <div className="bg-[#F6F8F7] rounded-lg p-4 border border-[#DCE5E1]">
            <h3 className="text-lg font-semibold text-[#132B27] mb-4">Preços</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Preço por Pessoa (MZN) *
                  </label>
                  <input
                    type="number"
                    value={form.precoPorPessoa}
                    onChange={(e) => setForm({ ...form, precoPorPessoa: parseFloat(e.target.value) })}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#132B27] mb-2">
                    Total (MZN)
                  </label>
                  <input
                    type="text"
                    value={precoTotal.toFixed(2)}
                    disabled
                    className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg bg-[#E8EEE9] text-[#132B27] font-semibold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Seção 5: Pagamento e Confirmação */}
          <div className="bg-[#F6F8F7] rounded-lg p-4 border border-[#DCE5E1]">
            <h3 className="text-lg font-semibold text-[#132B27] mb-4">Formas de Pagamento *</h3>
            <div className="space-y-3">
              {[
                { value: 'transferencia_bancaria' as PaymentMethod, label: 'Transferência Bancária' },
                { value: 'mbway' as PaymentMethod, label: 'MBWay' },
                { value: 'dinheiro' as PaymentMethod, label: 'Dinheiro' },
                { value: 'cheque' as PaymentMethod, label: 'Cheque' },
              ].map((method) => (
                <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formasPagamento.includes(method.value)}
                    onChange={() => togglePaymentMethod(method.value)}
                    className="w-4 h-4 rounded border-[#DCE5E1] text-[#3E7F5B]"
                  />
                  <span className="text-[#132B27]">{method.label}</span>
                </label>
              ))}
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Prazo para Confirmação (dias)
                </label>
                <input
                  type="number"
                  value={form.prazoPraConfirmacao}
                  onChange={(e) => setForm({ ...form, prazoPraConfirmacao: parseInt(e.target.value) })}
                  min="1"
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#132B27] mb-2">
                  Política de Cancelamento *
                </label>
                <textarea
                  value={form.politicaCancelamento}
                  onChange={(e) => setForm({ ...form, politicaCancelamento: e.target.value })}
                  className="w-full px-4 py-2 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B] min-h-20"
                  placeholder="ex: Cancelamento gratuito até 7 dias antes. Após isso, cobra-se 50% do valor."
                  required
                />
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-3 justify-end sticky bottom-0 bg-white border-t border-[#DCE5E1] p-4 -mx-6 px-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-[#DCE5E1] rounded-lg text-[#4B5F5A] hover:bg-[#F6F8F7] transition-colors font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Criando...' : 'Criar Orçamento'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
