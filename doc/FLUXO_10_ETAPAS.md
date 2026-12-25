# 🔄 Fluxo de 10 Etapas - Arquitetura

## ❌ Problema Identificado

Atualmente o sistema permite clicar em **2 botões simultâneos**:
- "Efectuar Reserva" 
- "Solicitar Orçamento"

Isso viola a **sequência lógica** do processo de aquisição.

---

## ✅ Solução: Fluxo Linear com 10 Etapas

### Nova Arquitetura

```
TURISTA CLICA EM PACOTE
    ↓
ETAPA 1-5: Solicitar Orçamento (workflow normal)
    ↓
Sistema gera Orçamento (OR-2026-001)
    ↓
Admin aprova Orçamento no painel
    ↓
Sistema envia notificação ao turista
    ↓
ETAPA 6: Turista clica "Efectuar Reserva"
    ↓
ETAPA 7: Pagamento
    ↓
ETAPA 8: Confirmação
    ↓
ETAPA 9: Prestação do Serviço
    ↓
ETAPA 10: Avaliação + Fidelização
```

---

## 🔧 Mudanças Técnicas Necessárias

### 1. BookingFlowPage.tsx

#### Remover botões simultâneos (linhas 410-427)

**ANTES (❌ Errado):**
```jsx
<div className="grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-[#F6F8F7]">
  <button onClick={() => handleModeSwitch('reserva')}>
    Efectuar reserva
  </button>
  <button onClick={() => handleModeSwitch('orcamento')}>
    Solicitar orçamento
  </button>
</div>
```

**DEPOIS (✅ Correto):**
```jsx
{/* APENAS mostrar "Solicitar Orçamento" no começo */}
<div className="flex gap-2">
  <button onClick={() => startQuotationProcess()}>
    📝 Solicitar Orçamento
  </button>
  {/* "Efectuar Reserva" aparece apenas após orçamento aprovado */}
  {quotationApproved && (
    <button onClick={() => startReservationProcess()}>
      ✅ Efectuar Reserva
    </button>
  )}
</div>
```

### 2. Adicionar Status de Orçamento

**Novo estado:**
```typescript
const [quotationStatus, setQuotationStatus] = useState<
  'pending' | 'approved' | 'rejected' | null
>(null);

const [quotationId, setQuotationId] = useState<string | null>(null);
```

### 3. Lógica do Fluxo

```typescript
// ETAPAS 1-5: Solicitação de Orçamento
function startQuotationProcess() {
  setMode('orcamento');
  setStep(0); // Volta ao passo 1
  // Usuario preenche form e submete
}

// Ao submeter orçamento:
function submitQuotation() {
  const quote = {
    id: generateQuoteId(), // OR-2026-001
    status: 'pending',      // Aguardando admin
    createdAt: new Date(),
    details: {...}
  };
  
  // Salva em localStorage ou Firebase
  saveQuotation(quote);
  setQuotationStatus('pending');
  setQuotationId(quote.id);
  
  // Aguarda aprovação
}

// Admin aprova no painel → evento de webhook/listener
function onQuotationApproved() {
  setQuotationStatus('approved');
  // Notifica turista que pode fazer reserva
}

// ETAPAS 6-10: Processo de Reserva
function startReservationProcess() {
  if (quotationStatus !== 'approved') {
    showError('Orçamento não foi aprovado');
    return;
  }
  
  setMode('reserva');
  setStep(0); // Novo fluxo para reserva
  // Usuario confirma dados e faz reserva
}

// ETAPA 7: Pagamento
function handlePayment() {
  // Integração com processador (Stripe, etc)
}

// ETAPA 8: Confirmação
function sendConfirmation() {
  // Email + WhatsApp com detalhes
}

// ETAPA 9: Prestação de Serviço
function serviceDelivery() {
  // Turista participa do serviço
  // Sistema agenda lembretes
}

// ETAPA 10: Avaliação + Fidelização
function requestReview() {
  // Formulário de feedback
  // Programa de fidelização (cupons, descontos)
}
```

### 4. Adicionar Verificação de Fluxo

```typescript
function validateBookingFlow() {
  if (mode === 'reserva' && !quotationApproved) {
    setError('Você precisa solicitar um orçamento primeiro');
    return false;
  }
  
  if (mode === 'orcamento' && quotationStatus === 'approved') {
    setWarning('Seu orçamento já foi aprovado. Clique em "Efectuar Reserva"');
  }
  
  return true;
}
```

---

## 📊 Estados do Sistema

```
┌─────────────────────────────────┐
│ TURISTA NOVO (Homepage)         │
│ quotationStatus: null           │
│ reservationStatus: null         │
└──────────────┬──────────────────┘
               │ Clica "Solicitar Orçamento"
               ↓
┌─────────────────────────────────┐
│ ETAPAS 1-5: ORÇAMENTO           │
│ quotationStatus: 'pending'      │
│ Preenche formulário             │
└──────────────┬──────────────────┘
               │ Submete
               ↓
┌─────────────────────────────────┐
│ AGUARDANDO APROVAÇÃO ADMIN      │
│ quotationStatus: 'pending'      │
│ quotationId: OR-2026-001        │
│ [Botão "Verificar Status"]      │
└──────────────┬──────────────────┘
               │ Admin aprova no painel
               ↓
┌─────────────────────────────────┐
│ ORÇAMENTO APROVADO              │
│ quotationStatus: 'approved'     │
│ Notificação ao turista          │
│ [Botão "Efectuar Reserva"]      │
└──────────────┬──────────────────┘
               │ Clica "Efectuar Reserva"
               ↓
┌─────────────────────────────────┐
│ ETAPAS 1-5: RESERVA             │
│ mode: 'reserva'                 │
│ Confirma dados                  │
└──────────────┬──────────────────┘
               │ Submete
               ↓
┌─────────────────────────────────┐
│ ETAPA 6: CONFIRMAÇÃO            │
│ reservationStatus: 'confirmed'  │
│ reservationId: FT-2026-001      │
└──────────────┬──────────────────┘
               │
               ↓
┌─────────────────────────────────┐
│ ETAPA 7: PAGAMENTO              │
│ paymentStatus: 'completed'      │
└──────────────┬──────────────────┘
               │
               ↓
┌─────────────────────────────────┐
│ ETAPA 8: EMAIL + SMS            │
│ confirmationSent: true          │
└──────────────┬──────────────────┘
               │
               ↓
┌─────────────────────────────────┐
│ ETAPA 9: SERVIÇO                │
│ serviceDelivered: true          │
│ Data do serviço                 │
└──────────────┬──────────────────┘
               │
               ↓
┌─────────────────────────────────┐
│ ETAPA 10: AVALIAÇÃO + FIDELIZAÇÃO│
│ [Formulário de Feedback]        │
│ [Programa de Pontos]            │
└─────────────────────────────────┘
```

---

## 📝 Mudanças em CatalogPages.tsx

Remover prefill com `mode: 'reserva'` direto.

**ANTES (❌):**
```jsx
onClick={() => onNavigate('booking', { 
  mode: 'reserva', // ← Permite pular orçamento
  itemTitle: package.name 
})}
```

**DEPOIS (✅):**
```jsx
onClick={() => onNavigate('booking', { 
  mode: 'orcamento', // ← Sempre começa com orçamento
  itemTitle: package.name 
})}
```

---

## 🔄 Integração com Admin Panel

O painel admin PHP tem:
- ✅ Vista de **Orçamentos** (OR-2026-001)
- ✅ Vista de **Reservas** (FT-2026-001)
- ✅ Botão para "Aprovar Orçamento"

Quando admin aprova → Listener no React notifica turista.

---

## 📱 UX/UI Changes

### Homepage/Pacotes
```
❌ [Efectuar Reserva] [Solicitar Orçamento]  (errado - 2 botões)

✅ [Solicitar Orçamento]  (correto - 1 botão)
```

### Após orçamento pendente
```
✅ Orçamento #OR-2026-001 criado
📧 Verifique seu email para acompanhamento
🔔 Notificação quando aprovado
```

### Após orçamento aprovado
```
✅ Orçamento Aprovado!
🎉 Agora você pode hacer a reserva
[Efectuar Reserva]
```

### Após reserva feita
```
✅ Reserva #FT-2026-001 Criada!
💳 Próximo: Pagamento
📅 Serviço em: 15 de Janeiro
```

---

## 🎯 Checklist de Implementação

- [ ] Remover botões simultâneos
- [ ] Adicionar estado `quotationStatus`
- [ ] Adicionar estado `quotationId`
- [ ] Implementar lógica de fluxo linear
- [ ] Validar sequência obrigatória
- [ ] Atualizar CatalogPages para começar com 'orcamento'
- [ ] Criar listener para aprovação admin
- [ ] Notificar turista quando orçamento aprovado
- [ ] Desabilitar "Effectuar Reserva" se orçamento não aprovado
- [ ] Testar fluxo completo de 10 etapas
- [ ] Deploy no Vercel
- [ ] Testar no painel admin

---

## 🚀 Resultado Final

```
✅ Fluxo linear obrigatório
✅ Orçamento sempre vem ANTES de Reserva
✅ 10 etapas bem definidas
✅ Admin controla aprovações
✅ Turista não pode pular etapas
✅ UX clara e intuitiva
```

---

**Data**: 21 de Dezembro de 2026
**Status**: 📋 Pronto para Implementação
