# Famba Tours - Admin Panel Quick Start

## Acesso Rápido

**URL**: http://localhost:8000  
**Email**: admin@fambatours.com  
**Password**: admin123

## Iniciar Servers

```bash
# Terminal 1: React Website (localhost:3001)
npm run dev

# Terminal 2: PHP Admin (localhost:8000)
cd admin
php -S localhost:8000
```

## O que Funciona

✅ **Login/Logout**  
✅ **Dashboard com KPIs**  
✅ **Orçamentos (Quotations)**
  - Listar todos os orçamentos
  - Criar novo orçamento
  - Editar orçamento existente
  - Deletar orçamento
  - Filtrar por status (rascunho, enviado, aceito, rejeitado)
  - Buscar por cliente/código

## Estrutura do Admin

```
Painel Admin
├── Dashboard
│   ├── 4 KPIs (Reservas, Receita, Clientes, Pendentes)
│   └── Rápido acesso a funcionalidades
├── Orçamentos ✅
│   ├── Tabela com filtros
│   ├── Modal de criação/edição
│   └── Ações (view, send, delete)
├── Reservas (placeholder)
├── Clientes (placeholder)
└── Pagamentos (placeholder)
```

## Dados de Teste

Já vêm com 4 orçamentos mockados:

1. **ORC-2026-001** - João Silva (rascunho)
2. **ORC-2026-002** - Maria Santos (enviado)
3. **ORC-2026-003** - Pedro Oliveira (aceito)
4. **ORC-2026-004** - Ana Costa (rejeitado)

Pode criar/editar/deletar livremente - usa mock data até Firebase estar configurado.

## API Usage (Para Integração)

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@fambatours.com","password":"admin123"}'
```

### Listar Orçamentos
```bash
curl -X GET http://localhost:8000/api/orcamentos
```

### Criar Orçamento
```bash
curl -X POST http://localhost:8000/api/orcamentos \
  -H "Content-Type: application/json" \
  -d '{
    "codigo": "ORC-2026-005",
    "cliente": "Carlos Silva",
    "servico": "Tour Premium",
    "pessoas": 5,
    "dias": 2,
    "total": 1500.00,
    "status": "rascunho"
  }'
```

## Próximos Passos

1. **Deploy Firestore Rules**
   ```bash
   firebase deploy --only firestore:rules
   ```
   
2. **Implementar Reservas, Clientes, Pagamentos**
   - Seguir mesmo pattern da vista de Orçamentos
   
3. **Integração de Email**
   - Setup SwiftMailer para notificações
   
4. **Integração WhatsApp**
   - Setup Twilio para confirmações

## Problemas Comuns

**"Database (default) does not exist"**  
→ Firestore rules ainda não foram deployadas. Use mock data ou faça deploy.

**"Não autenticado"**  
→ Faça login primeiro. Cookies com sessão.

**"Sem permissão"**  
→ Regras Firestore restritivas. Relaxe em dev mode.

## Arquivos Importantes

- `admin/index.php` - Router e endpoints
- `admin/views/orcamentos.php` - UI/UX da vista
- `admin/config/firebase.php` - Conexão Firestore
- `admin/.env` - Configurações
- `firestore.rules` - Regras de acesso

---

**Status**: ✅ Pronto para testes em localhost  
**Próximo**: Deploy Firestore + Implementar demais vistas
