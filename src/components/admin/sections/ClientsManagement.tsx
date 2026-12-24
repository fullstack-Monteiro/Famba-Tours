import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

export function ClientsManagement() {
  const [searchTerm, setSearchTerm] = useState('');

  const clients = [
    {
      id: '1',
      nome: 'João Silva',
      email: 'joao@email.com',
      telefone: '+258 82 1234567',
      nacionalidade: 'Portugal',
      reservas: 2,
      totalGasto: 3500,
      avaliacaoMedia: 4.5,
    },
    {
      id: '2',
      nome: 'Maria Santos',
      email: 'maria@email.com',
      telefone: '+258 84 7654321',
      nacionalidade: 'Brasil',
      reservas: 1,
      totalGasto: 1500,
      avaliacaoMedia: 5,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#132B27]">Gestão de Clientes</h1>
          <p className="text-[#4B5F5A] mt-1">Total: {clients.length} clientes</p>
        </div>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E7F5B] text-white rounded-lg hover:bg-[#316649] transition-colors font-semibold">
          <Plus className="w-5 h-5" />
          Novo Cliente
        </button>
      </div>

      {/* Filtro */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#4B5F5A]" />
          <input
            type="text"
            placeholder="Buscar por nome, email ou telefone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-[#DCE5E1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3E7F5B]"
          />
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-[#DCE5E1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F6F8F7] border-b border-[#DCE5E1]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Nome</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Telefone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Reservas</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Total Gasto</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Avaliação</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#132B27]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5E1]">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-[#F6F8F7] transition-colors">
                  <td className="px-6 py-4 font-semibold text-[#132B27]">{client.nome}</td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{client.email}</td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{client.telefone}</td>
                  <td className="px-6 py-4 text-[#4B5F5A]">{client.reservas}</td>
                  <td className="px-6 py-4 font-semibold text-[#132B27]">{client.totalGasto} MZN</td>
                  <td className="px-6 py-4">⭐ {client.avaliacaoMedia}</td>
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
