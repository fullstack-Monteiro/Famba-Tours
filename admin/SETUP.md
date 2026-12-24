# Famba Tours Admin Panel - Setup Guide

## Overview

Admin panel em PHP 8.5+ com Bootstrap 5 integrado com Firebase Firestore via REST API.

- **Frontend**: React website em localhost:3001
- **Backend Admin**: PHP em localhost:8000
- **Database**: Firebase Firestore (ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c)

## Instalação e Execução

### 1. Iniciar servers

```bash
# Terminal 1: React website
npm run dev

# Terminal 2: PHP admin panel  
cd admin && php -S localhost:8000
```

### 2. Acessar

- **Website**: http://localhost:3001
- **Admin**: http://localhost:8000
- **Credentials**: admin@fambatours.com / admin123

## Configuração do Firestore

### A. Atualizar Regras (IMPORTANTE)

As regras do Firestore em `firestore.rules` precisam ser deployadas. Durante desenvolvimento, as regras são permissivas para testar a API.

**Opção 1: Usar Firebase CLI**

```bash
# Instalar globally
npm install -g firebase-tools

# Login com sua conta Google
firebase login

# Deploy rules
firebase deploy --only firestore:rules
```

**Opção 2: Atualizar via Console Firebase**

1. Abrir [Firebase Console](https://console.firebase.google.com)
2. Projeto: `big-mode-p3zd3`
3. Firestore Database
4. Aba "Rules"
5. Copiar conteúdo de `firestore.rules` e fazer deploy

### B. Verificar Database ID

O admin usa o database ID: `ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c`

Este valor está em `.env`:
```
FIREBASE_DATABASE_ID=ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c
```

### C. Testar Conexão

Depois de fazer deploy das regras:

```bash
# Login no admin
curl -X POST http://localhost:8000/admin/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@fambatours.com","password":"admin123"}'

# Seed de dados de teste (dev only)
curl -b cookies.txt -X POST http://localhost:8000/admin/api/seed \
  -H "Content-Type: application/json"

# Listar orçamentos
curl -b cookies.txt http://localhost:8000/admin/api/orcamentos
```

## Arquitetura

### Estrutura do Projeto

```
admin/
├── config/
│   ├── config.php           # Configurações globais, carrega .env
│   ├── auth.php            # Classe Auth - sessão e autenticação
│   └── firebase.php        # Classe FirebaseService - REST API do Firestore
├── views/
│   ├── login.php           # Página de login
│   ├── dashboard.php       # Dashboard principal com KPIs
│   ├── orcamentos.php      # Gestão de orçamentos (quotations)
│   ├── reservas.php        # (placeholder) Gestão de reservas
│   ├── clientes.php        # (placeholder) Gestão de clientes
│   └── pagamentos.php      # (placeholder) Gestão de pagamentos
├── index.php               # Router principal + API endpoints
├── seed.php                # (CLI) Script para popular dados de teste
├── .env                    # Variáveis de ambiente (não commit)
├── .htaccess              # Rewrite rules para URLs limpas
└── SETUP.md               # Este arquivo
```

### Fluxo de Requisição

1. **Request chega em `index.php`**
2. **Router identifica rota** (API ou página HTML)
3. **Para API**:
   - `Auth::requireAuth()` valida sessão
   - Chama `FirebaseService` para CRUD no Firestore
   - Retorna JSON
4. **Para HTML**:
   - `Auth::requireAuth()` redireciona ao login se não autenticado
   - Renderiza view correspondente
   - Frontend JS faz AJAX requests para a API

### Endpoints API

```
POST   /admin/api/auth/login       - Login (sem autenticação)
GET    /admin/api/auth/logout      - Logout
GET    /admin/api/auth/check       - Verificar autenticação

GET    /admin/api/orcamentos       - Listar orçamentos
POST   /admin/api/orcamentos       - Criar orçamento
GET    /admin/api/orcamentos/{id}  - Detalhes de orçamento
PUT    /admin/api/orcamentos/{id}  - Atualizar orçamento
DELETE /admin/api/orcamentos/{id}  - Deletar orçamento

[Similar para /reservas, /clientes, /pagamentos]
```

## Tipos de Dados (Firestore Collections)

### orcamentos

```json
{
  "codigo": "ORC-2026-001",
  "cliente": "João Silva",
  "email": "joao@example.com",
  "telefone": "+258 84 123 4567",
  "servico": "Experiência Ecológica",
  "pessoas": 4,
  "dias": 1,
  "dataInicio": "2026-01-15",
  "dataFim": "2026-01-15",
  "precoUnitario": 150.00,
  "total": 600.00,
  "status": "rascunho|enviado|aceito|rejeitado",
  "validoAte": "2026-01-20"
}
```

### reservas

```json
{
  "codigo": "RES-2026-001",
  "cliente_id": "...",
  "orcamento_id": "...",
  "dataInicio": "2026-01-15",
  "dataFim": "2026-01-20",
  "pessoas": 4,
  "total": 1200.00,
  "status": "pendente|confirmada|cancelada|finalizada",
  "pagamento": {
    "metodo": "online|dinheiro|outro",
    "status": "pendente|pago|refundado",
    "dataPagamento": "2026-01-10"
  }
}
```

## Desenvolvimento

### Adicionar Nova Vista

1. Criar `views/nova-vista.php` com HTML + JS
2. Adicionar rota em `index.php`:
   ```php
   if ($uri === '/nova-vista') {
       $auth->requireAuth();
       require VIEWS_PATH . '/nova-vista.php';
       exit;
   }
   ```
3. Adicionar endpoints API em `index.php`:
   ```php
   if ($resource === 'novo-recurso') {
       // GET, POST, PUT, DELETE
   }
   ```

### Debug

Habilitar debug mode em `.env`:
```
APP_ENV=development
DEBUG=true
```

Erros PHP serão exibidos. Resposta da API inclui detalhes de erro.

## TODO

- [ ] Implementar Reservas view (similar a Orcamentos)
- [ ] Implementar Clientes view
- [ ] Implementar Pagamentos view  
- [ ] Email templates (SwiftMailer)
- [ ] WhatsApp integration (Twilio)
- [ ] Relatórios (PDF export, gráficos)
- [ ] Backup automático Firestore
- [ ] Dashboard KPIs em tempo real
- [ ] Auditoria de ações (logs)

## Troubleshooting

### "Não autenticado"
- Certifique-se que o login foi bem-sucedido
- Verificar cookies do navegador
- Limpar cache e tentar novamente

### "Erro ao conectar Firestore"
- Verificar se `.env` tem `FIREBASE_API_KEY` preenchida
- Verificar se `FIREBASE_DATABASE_ID` está correto
- Verificar se regras Firestore foram deployadas
- Testar com cURL direto

### "Coleção não encontrada"
- Firestore não cria coleções automaticamente
- Use o endpoint `/api/seed` (dev) para popular dados de teste
- Ou crie manualmente no Firebase Console

## Segurança

⚠️ **IMPORTANTE**: Em produção:

1. Mudar credenciais Admin
2. Usar Custom Claims ou Service Accounts para autenticação REST
3. Implementar rate limiting
4. Usar HTTPS
5. Validação rigorosa de entrada
6. CORS restritivo
7. Regras Firestore específicas e restritivas
