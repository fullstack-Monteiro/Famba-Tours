// Serviços para gerenciar dados do admin no Firebase
// Mapeia rigorosamente cada etapa do processo de aquisição do documento

import { db } from './firebase';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import type {
  Client,
  Orcamento,
  Reserva,
  ReservationState,
  PaymentStatus,
  PaymentMethod,
} from '../types/admin';

// ============= CLIENTES (Etapa 1-2) =============

export const clientsService = {
  // Buscar todos os clientes
  async getAll(): Promise<Client[]> {
    const snap = await getDocs(collection(db, 'clientes'));
    return snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      dataRegistro: doc.data().dataRegistro?.toDate() || new Date(),
    } as Client));
  },

  // Buscar cliente por ID
  async getById(id: string): Promise<Client | null> {
    const docSnap = await getDoc(doc(db, 'clientes', id));
    if (!docSnap.exists()) return null;
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      dataRegistro: data.dataRegistro?.toDate() || new Date(),
    } as Client;
  },

  // Criar novo cliente
  async create(client: Omit<Client, 'id'>): Promise<string> {
    const ref = doc(collection(db, 'clientes'));
    await setDoc(ref, {
      ...client,
      dataRegistro: Timestamp.fromDate(client.dataRegistro || new Date()),
      totalGasto: 0,
      numeroReservas: 0,
      ativo: true,
    });
    return ref.id;
  },

  // Atualizar cliente
  async update(id: string, updates: Partial<Client>): Promise<void> {
    await updateDoc(doc(db, 'clientes', id), {
      ...updates,
      dataRegistro: updates.dataRegistro 
        ? Timestamp.fromDate(updates.dataRegistro)
        : undefined,
    });
  },

  // Buscar cliente por email
  async getByEmail(email: string): Promise<Client | null> {
    const q = query(collection(db, 'clientes'), where('email', '==', email));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const doc = snap.docs[0];
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      dataRegistro: data.dataRegistro?.toDate() || new Date(),
    } as Client;
  },
};

// ============= ORÇAMENTOS (Etapa 4) =============

export const orcamentosService = {
  // Buscar todos os orçamentos
  async getAll(filters?: { status?: string; clienteId?: string }): Promise<Orcamento[]> {
    let q: QueryConstraint[] = [orderBy('dataCriacao', 'desc')];

    if (filters?.status) {
      q.push(where('status', '==', filters.status));
    }
    if (filters?.clienteId) {
      q.push(where('clienteId', '==', filters.clienteId));
    }

    const snap = await getDocs(query(collection(db, 'orcamentos'), ...q));
    return snap.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        data: data.data?.toDate() || new Date(),
        dataCriacao: data.dataCriacao?.toDate() || new Date(),
        dataValidade: data.dataValidade?.toDate() || new Date(),
      } as Orcamento;
    });
  },

  // Buscar orçamento por ID
  async getById(id: string): Promise<Orcamento | null> {
    const docSnap = await getDoc(doc(db, 'orcamentos', id));
    if (!docSnap.exists()) return null;
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      data: data.data?.toDate() || new Date(),
      dataCriacao: data.dataCriacao?.toDate() || new Date(),
      dataValidade: data.dataValidade?.toDate() || new Date(),
    } as Orcamento;
  },

  // Criar novo orçamento
  async create(orcamento: Omit<Orcamento, 'id'>): Promise<string> {
    const ref = doc(collection(db, 'orcamentos'));
    await setDoc(ref, {
      ...orcamento,
      data: Timestamp.fromDate(orcamento.data || new Date()),
      dataCriacao: Timestamp.fromDate(new Date()),
      dataValidade: Timestamp.fromDate(orcamento.dataValidade || new Date()),
    });
    return ref.id;
  },

  // Atualizar orçamento
  async update(id: string, updates: Partial<Orcamento>): Promise<void> {
    await updateDoc(doc(db, 'orcamentos', id), {
      ...updates,
      data: updates.data ? Timestamp.fromDate(updates.data) : undefined,
      dataValidade: updates.dataValidade 
        ? Timestamp.fromDate(updates.dataValidade)
        : undefined,
    });
  },
};

// ============= RESERVAS (Etapa 5) =============

export const reservasService = {
  // Buscar todas as reservas
  async getAll(filters?: { estado?: ReservationState; clienteId?: string }): Promise<Reserva[]> {
    let q: QueryConstraint[] = [orderBy('dataCriacao', 'desc')];

    if (filters?.estado) {
      q.push(where('estado', '==', filters.estado));
    }
    if (filters?.clienteId) {
      q.push(where('clienteId', '==', filters.clienteId));
    }

    const snap = await getDocs(query(collection(db, 'reservas'), ...q));
    return snap.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        data: data.data?.toDate() || new Date(),
        dataCriacao: data.dataCriacao?.toDate() || new Date(),
        dataAtualizacao: data.dataAtualizacao?.toDate() || new Date(),
        dataHora24hAntes: data.dataHora24hAntes?.toDate(),
        confirmacaoReserva: {
          ...data.confirmacaoReserva,
          data: data.confirmacaoReserva?.data?.toDate(),
        },
        pagamento: {
          ...data.pagamento,
          dataPagamento: data.pagamento?.dataPagamento?.toDate(),
        },
      } as Reserva;
    });
  },

  // Buscar reserva por ID
  async getById(id: string): Promise<Reserva | null> {
    const docSnap = await getDoc(doc(db, 'reservas', id));
    if (!docSnap.exists()) return null;
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      data: data.data?.toDate() || new Date(),
      dataCriacao: data.dataCriacao?.toDate() || new Date(),
      dataAtualizacao: data.dataAtualizacao?.toDate() || new Date(),
      dataHora24hAntes: data.dataHora24hAntes?.toDate(),
    } as Reserva;
  },

  // Buscar reserva por código (FT-2026-0001)
  async getByCode(codigo: string): Promise<Reserva | null> {
    const q = query(collection(db, 'reservas'), where('codigo', '==', codigo));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const doc = snap.docs[0];
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      data: data.data?.toDate() || new Date(),
      dataCriacao: data.dataCriacao?.toDate() || new Date(),
      dataAtualizacao: data.dataAtualizacao?.toDate() || new Date(),
    } as Reserva;
  },

  // Gerar próximo código de reserva
  async getNextCode(): Promise<string> {
    const snap = await getDocs(
      query(collection(db, 'reservas'), orderBy('codigo', 'desc'))
    );
    if (snap.empty) return 'FT-2026-0001';

    const lastCode = snap.docs[0].data().codigo;
    const num = parseInt(lastCode.split('-')[2]) + 1;
    return `FT-2026-${String(num).padStart(4, '0')}`;
  },

  // Criar nova reserva
  async create(reserva: Omit<Reserva, 'id'>): Promise<string> {
    const ref = doc(collection(db, 'reservas'));
    await setDoc(ref, {
      ...reserva,
      data: Timestamp.fromDate(reserva.data || new Date()),
      dataCriacao: Timestamp.fromDate(new Date()),
      dataAtualizacao: Timestamp.fromDate(new Date()),
    });
    return ref.id;
  },

  // Atualizar reserva
  async update(id: string, updates: Partial<Reserva>): Promise<void> {
    await updateDoc(doc(db, 'reservas', id), {
      ...updates,
      data: updates.data ? Timestamp.fromDate(updates.data) : undefined,
      dataAtualizacao: Timestamp.fromDate(new Date()),
    });
  },

  // Mudar estado da reserva (com validação de transições)
  async changeState(id: string, newState: ReservationState): Promise<void> {
    // Validar transições permitidas conforme documento
    const validTransitions: Record<ReservationState, ReservationState[]> = {
      solicitada: ['em_analise', 'cancelada'],
      em_analise: ['pre_reservada', 'cancelada'],
      pre_reservada: ['aguardando_pagamento', 'cancelada'],
      aguardando_pagamento: ['confirmada', 'cancelada'],
      confirmada: ['em_execucao', 'cancelada'],
      em_execucao: ['concluida', 'cancelada'],
      concluida: [],
      cancelada: [],
    };

    const doc = await this.getById(id);
    if (!doc) throw new Error('Reserva não encontrada');

    if (!validTransitions[doc.estado].includes(newState)) {
      throw new Error(
        `Transição inválida: ${doc.estado} → ${newState}`
      );
    }

    await this.update(id, {
      estado: newState,
      dataAtualizacao: new Date(),
    });
  },

  // Deletar reserva
  async delete(id: string): Promise<void> {
    await deleteDoc(doc(db, 'reservas', id));
  },
};

// ============= PAGAMENTOS (Etapa 6) =============

export const pagamentosService = {
  // Buscar todos os pagamentos
  async getAll(filters?: { status?: PaymentStatus; reservaId?: string }): Promise<any[]> {
    let q: QueryConstraint[] = [orderBy('dataPagamento', 'desc')];

    if (filters?.status) {
      q.push(where('status', '==', filters.status));
    }
    if (filters?.reservaId) {
      q.push(where('reservaId', '==', filters.reservaId));
    }

    const snap = await getDocs(query(collection(db, 'pagamentos'), ...q));
    return snap.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        dataPagamento: data.dataPagamento?.toDate() || new Date(),
        dataCriacao: data.dataCriacao?.toDate() || new Date(),
      };
    });
  },

  // Registrar pagamento
  async createPayment(payment: {
    reservaId: string;
    valor: number;
    metodo: PaymentMethod;
    status: PaymentStatus;
    comprovativo?: string;
    notas?: string;
  }): Promise<string> {
    const ref = doc(collection(db, 'pagamentos'));
    await setDoc(ref, {
      ...payment,
      dataCriacao: Timestamp.fromDate(new Date()),
      dataPagamento: Timestamp.fromDate(new Date()),
    });
    return ref.id;
  },

  // Atualizar pagamento
  async update(id: string, updates: any): Promise<void> {
    await updateDoc(doc(db, 'pagamentos', id), updates);
  },
};

// ============= AVALIAÇÕES (Etapa 11) =============

export const avaliacoesService = {
  // Buscar avaliações de uma reserva
  async getByReserva(reservaId: string): Promise<any | null> {
    const q = query(collection(db, 'avaliacoes'), where('reservaId', '==', reservaId));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const data = snap.docs[0].data();
    return {
      id: snap.docs[0].id,
      ...data,
      dataCriacao: data.dataCriacao?.toDate() || new Date(),
    };
  },

  // Registrar avaliação
  async create(avaliacao: {
    reservaId: string;
    clienteId: string;
    pontuacaoAtendimento: number;
    pontuacaoGuia: number;
    pontuacaoTransporte: number;
    pontuacaoAtividade: number;
    experienciaCorrespondiuExpectativas: boolean;
    avaliacaoQualidadePreco: number;
    recomendaria: boolean;
    aspectoParaMelhorar?: string;
  }): Promise<string> {
    const ref = doc(collection(db, 'avaliacoes'));
    await setDoc(ref, {
      ...avaliacao,
      dataCriacao: Timestamp.fromDate(new Date()),
    });
    return ref.id;
  },
};
