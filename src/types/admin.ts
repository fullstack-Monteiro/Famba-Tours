// Types para o Painel Admin conforme documento "Modelo de Processo para Aquisição de Serviços"

export type ReservationState = 
  | 'solicitada'
  | 'em_analise'
  | 'pre_reservada'
  | 'aguardando_pagamento'
  | 'confirmada'
  | 'em_execucao'
  | 'concluida'
  | 'cancelada';

export type PaymentStatus = 
  | 'nao_pago'
  | 'pago'
  | 'parcial'
  | 'atrasado'
  | 'cancelado';

export type PaymentMethod = 
  | 'transferencia_bancaria'
  | 'mbway'
  | 'dinheiro'
  | 'cheque'
  | 'outro';

export interface Client {
  id: string;
  nome: string;
  nacionalidade?: string;
  email: string;
  telefone: string;
  whatsapp?: string;
  endereco?: string;
  dataRegistro: Date;
  totalGasto: number;
  numeroReservas: number;
  avaliacaoMedia?: number;
  notas?: string;
  vip?: boolean;
}

export interface RequisicoesInformacaoInicial {
  nomeDoTurista: string;
  nacionalidade?: string;
  numeroDePessoas: number;
  dataPretendida: Date;
  localDePartida: string;
  destino: string;
  tipoDeAtividadePretendida: string;
  duracao?: string;
  necessidadesEspeciais?: string;
  contatoTelefonicoWhatsApp: string;
  email?: string;
}

export interface NecessidadeIdentificada {
  tipoAtividade: 'passeios' | 'natureza_aventura' | 'turismo_cultural' | 'pacotes_turisticos';
  descricao: string;
  detalhes?: string;
}

export interface OpcaoServico {
  nome: string;
  duracao: string;
  local: string;
  atividades: string[];
  transporte?: string;
  guia?: string;
  alimentacao?: string;
  alojamento?: string;
  preco: number;
  condicoes?: string;
  disponibilidade: boolean;
}

export interface Orcamento {
  id: string;
  codigoReferencia: string;
  nomeCliente: string;
  numeroDePessoas: number;
  numeroPessoas: number;
  data: Date;
  servicoSolicitado: string;
  itinerario: string;
  servicosIncluidos: string[];
  servicosNaoIncluidos: string[];
  precoPorPessoa: number;
  precoTotal: number;
  formasDePagamento: PaymentMethod[];
  prazoPraConfirmacao: number; // em dias
  politicaCancelamento: string;
  contatos: {
    telefone: string;
    email: string;
    whatsapp?: string;
  };
  dataCriacao: Date;
  dataValidade: Date;
  status: 'rascunho' | 'enviado' | 'aceito' | 'rejeitado';
}

export interface Reserva {
  id: string;
  codigo: string; // FT-2026-0001
  clienteId: string;
  nomeCliente: string;
  numeroDePessoas: number;
  data: Date;
  servico: string;
  itinerario: string;
  servicosIncluidos: string[];
  servicosNaoIncluidos: string[];
  precoTotal: number;
  pagamento: {
    status: PaymentStatus;
    metodo?: PaymentMethod;
    valorPago: number;
    saldo?: number;
    dataPagamento?: Date;
    comprovativo?: string;
  };
  estado: ReservationState;
  confirmacaoReserva: {
    nomeCliente: string;
    codigo: string;
    numeroPessoas: number;
    data: Date;
    hora: string;
    localEncontro: string;
    atividade: string;
    duracao: string;
    guiaResponsavel?: string;
    transporte?: string;
    valorPago: number;
    saldo?: number;
    contatoEmergencia?: string;
    recomendacoes?: string[];
  };
  preparacaoAtividade?: {
    guia?: string;
    transporte?: string;
    motorista?: string;
    equipamentos: string[];
    bilhetesEntradas?: string;
    alojamento?: string;
    alimentacao?: string;
    condicoesMeterologicas?: string;
    seguranca?: string;
    contatosFornecedores?: string;
    hoarioPartida?: string;
    listaParticipantes?: string;
  };
  dataHora24hAntes?: Date;
  encerramento?: {
    confirmacaoTermino: Date;
    segurancaParticipantes: boolean;
    equipamentosRecolhidos: boolean;
    saldoResolvido: boolean;
    ocorrencias?: string;
    dataRegistro: Date;
  };
  avaliacao?: {
    pontuacaoAtendimento: number;
    pontuacaoGuia: number;
    pontuacaoTransporte: number;
    pontuacaoAtividade: number;
    experienciaCorrespondiuExpectativas: boolean;
    avaliacaoQualidadePreco: number;
    recomendaria: boolean;
    aspectoParaMelhorar?: string;
    dataCriacao: Date;
  };
  dataCriacao: Date;
  dataAtualizacao: Date;
}

export interface RelatorioAcompanhamento {
  codigo: string;
  cliente: string;
  servico: string;
  data: Date;
  numeroPessoas: number;
  valor: number;
  pagamento: PaymentStatus;
  estado: ReservationState;
}

export interface AdminUser {
  id: string;
  email: string;
  nome: string;
  nivel: 'admin_master' | 'gestor_reservas' | 'gestor_conteudo' | 'gestor_pagamentos' | 'visualizador';
  ativo: boolean;
  dataCriacao: Date;
  ultimoAcesso?: Date;
}

export interface NotificacaoAdmin {
  id: string;
  tipo: 'nova_solicitacao' | 'pagamento_vencido' | 'lembranca_24h' | 'nova_avaliacao' | 'reserva_confirmada';
  titulo: string;
  mensagem: string;
  relacionadoA?: string; // ID da reserva ou cliente
  lida: boolean;
  dataCriacao: Date;
  dataLeitura?: Date;
}
