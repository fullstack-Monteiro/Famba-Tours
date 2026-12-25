# 🌍 Famba Tours - Turismo e Cultura em Moçambique

Sistema completo de turismo e cultura com website React e painel admin PHP.

## 🚀 Quick Start

```bash
# Website React
npm run dev
# → http://localhost:3001

# Admin Panel PHP
cd admin
php -S localhost:8000
# → http://localhost:8000
```

## 📂 Estrutura do Projeto

```
famba-tours/
├── doc/                          # 📖 TODA A DOCUMENTAÇÃO AQUI
│   ├── LEIA_PRIMEIRO.md         # ⭐ COMECE AQUI!
│   ├── RESUMO_FINAL.md          # Visão completa
│   ├── CHECKLIST_COMPLETO.md    # Verificação
│   ├── FLUXO_10_ETAPAS.md       # Arquitetura
│   ├── IMPLEMENTACAO_*.md       # Detalhes
│   ├── DEPLOY_VERCEL.md         # Deploy completo
│   ├── VERCEL_QUICK_START.md    # Deploy rápido (5 min)
│   ├── VERCEL_STEP_BY_STEP.md   # Deploy passo a passo
│   └── ...
│
├── src/                          # Código React
│   ├── components/
│   │   ├── BookingFlowPage.tsx   # ✨ Fluxo de 10 etapas
│   │   ├── CatalogPages.tsx      # Pacotes
│   │   └── ...
│   └── ...
│
├── admin/                        # Painel Admin PHP
│   ├── views/
│   │   ├── dashboard.php
│   │   ├── orcamentos.php        # Orçamentos CRUD
│   │   ├── reservas.php          # Reservas CRUD
│   │   ├── clientes.php          # Clientes CRUD
│   │   ├── pagamentos.php        # Pagamentos CRUD
│   │   └── login.php
│   ├── config/
│   │   ├── firebase.php          # Firestore config
│   │   ├── mock-data.php         # Mock data fallback
│   │   └── auth.php
│   ├── css/
│   │   └── responsive.css        # Estilos mobile
│   └── index.php                 # Router
│
├── public/                       # Assets estáticos
├── package.json
└── ...
```

## ✨ Features

### 🌐 Website React
- ✅ Homepage + Experiências + Pacotes
- ✅ **Fluxo de 10 Etapas** (Obrigatório!)
- ✅ Responsivo (Mobile/Tablet/Desktop)
- ✅ Multi-idioma (PT, EN, FR, ES, DE)
- ✅ Firebase integration

### ⚙️ Admin Panel PHP
- ✅ Dashboard com KPIs
- ✅ CRUD: Orçamentos, Reservas, Clientes, Pagamentos
- ✅ Hamburger menu (mobile)
- ✅ Card layout responsivo
- ✅ Autenticação
- ✅ Mock data fallback

### 🔄 Fluxo de 10 Etapas
```
1-5: Solicitar Orçamento (OBRIGATÓRIO)
     ↓
6-10: Efectuar Reserva (após aprovação admin)
      ↓
Pagamento → Confirmação → Serviço → Avaliação
```

## 📖 Documentação

**COMECE AQUI:** `doc/LEIA_PRIMEIRO.md` ⭐

Todos os documentos estão em `doc/`:

| Documento | Descrição |
|-----------|-----------|
| `LEIA_PRIMEIRO.md` | Guia de navegação rápido ⭐ |
| `RESUMO_FINAL.md` | Visão completa do projeto |
| `CHECKLIST_COMPLETO.md` | Tudo verificado ✅ |
| `FLUXO_10_ETAPAS.md` | Arquitetura do fluxo |
| `IMPLEMENTACAO_*.md` | Detalhes de implementação |
| `DEPLOY_VERCEL.md` | Guia completo deploy |
| `VERCEL_QUICK_START.md` | Deploy em 5 minutos |
| `VERCEL_STEP_BY_STEP.md` | Deploy passo a passo |

## 🛠️ Tecnologias

| Stack | Tecnologia |
|-------|-----------|
| **Frontend** | React + TypeScript + TailwindCSS |
| **Backend Admin** | PHP puro |
| **Build** | Vite |
| **Host** | Vercel (React) |
| **Dados** | Firebase Firestore |

## 🚀 Deploy

### Vercel (Website React)

```bash
# 1. Ir para https://vercel.com
# 2. Importar repositório
# 3. Adicionar 4 variáveis Firebase
# 4. Clicar Deploy
```

Ver: `doc/VERCEL_QUICK_START.md` para guia rápido (5 min)

## 📊 Status

```
✅ Code: 100% completo
✅ Tests: Passando
✅ Build: Sem erros
✅ Docs: Completa
✅ GitHub: Sincronizado
✅ Pronto para Produção: SIM!
```

## 🔗 Links Úteis

- 🐙 [GitHub](https://github.com/fullstack-Monteiro/Famba-Tours)
- 🚀 [Vercel](https://vercel.com)
- 🔥 [Firebase](https://firebase.google.com)

## 📞 Precisa de Ajuda?

Veja `doc/LEIA_PRIMEIRO.md` para guia completo!

---

**Versão**: 1.0  
**Data**: 21 de Dezembro de 2026  
**Status**: ✅ Pronto para Produção

🎊 Bem-vindo ao Famba Tours! 🎊
