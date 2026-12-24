/**
 * Script para adicionar dados de teste no Firestore
 * Execute: node admin/seed.js
 */

import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Configuração do Firebase
const firebaseConfig = {
  projectId: "big-mode-p3zd3",
  appId: "1:97274628900:web:e7dc415d89837bbb6001b1",
  apiKey: "AIzaSyCuCpoesLS0FmCbAMlTIlvZJeHJPcdCE8c",
  authDomain: "big-mode-p3zd3.firebaseapp.com",
  databaseURL: "https://big-mode-p3zd3.firebaseio.com",
  storageBucket: "big-mode-p3zd3.firebasestorage.app",
  messagingSenderId: "97274628900",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("=== Seeding Firestore ===\n");

// Dados de teste - Orçamentos
const orcamentos = [
  {
    codigo: "ORC-2026-001",
    cliente: "João Silva",
    email: "joao@example.com",
    telefone: "+258 84 123 4567",
    servico: "Experiência Ecológica",
    descricao: "Passeio na floresta de mangais",
    pessoas: 4,
    dias: 1,
    dataInicio: "2026-01-15",
    dataFim: "2026-01-15",
    precoUnitario: 150.0,
    total: 600.0,
    status: "rascunho",
    validoAte: "2026-01-20",
  },
  {
    codigo: "ORC-2026-002",
    cliente: "Maria Santos",
    email: "maria@example.com",
    telefone: "+258 82 987 6543",
    servico: "Passeio Cultural",
    descricao: "Exploração histórica de Inhambane",
    pessoas: 2,
    dias: 2,
    dataInicio: "2026-01-20",
    dataFim: "2026-01-21",
    precoUnitario: 200.0,
    total: 800.0,
    status: "enviado",
    validoAte: "2026-01-25",
  },
  {
    codigo: "ORC-2026-003",
    cliente: "Pedro Oliveira",
    email: "pedro@example.com",
    telefone: "+258 85 555 1234",
    servico: "Praia de Tofo",
    descricao: "Dia de praia com atividades aquáticas",
    pessoas: 6,
    dias: 1,
    dataInicio: "2026-02-01",
    dataFim: "2026-02-01",
    precoUnitario: 100.0,
    total: 600.0,
    status: "aceito",
    validoAte: "2026-01-31",
  },
];

// Dados de teste - Clientes
const clientes = [
  {
    nome: "João Silva",
    email: "joao@example.com",
    telefone: "+258 84 123 4567",
    pais: "Portugal",
    dataCadastro: new Date().toISOString().split("T")[0],
  },
  {
    nome: "Maria Santos",
    email: "maria@example.com",
    telefone: "+258 82 987 6543",
    pais: "Brasil",
    dataCadastro: new Date().toISOString().split("T")[0],
  },
];

async function seed() {
  try {
    // Adicionar orçamentos
    console.log("Adicionando orçamentos...");
    for (const orcamento of orcamentos) {
      const doc = await addDoc(collection(db, "orcamentos"), orcamento);
      console.log(`✓ Orçamento criado: ${orcamento.codigo} (ID: ${doc.id})`);
    }

    // Adicionar clientes
    console.log("\nAdicionando clientes...");
    for (const cliente of clientes) {
      const doc = await addDoc(collection(db, "clientes"), cliente);
      console.log(`✓ Cliente criado: ${cliente.nome} (ID: ${doc.id})`);
    }

    console.log("\n=== Seed completo! ===");
    process.exit(0);
  } catch (error) {
    console.error("✗ Erro:", error.message);
    process.exit(1);
  }
}

seed();
