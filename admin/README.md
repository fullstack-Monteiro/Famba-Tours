# Famba Tours - Admin Panel (PHP)

Painel administrativo para gerenciar o processo de aquisição de serviços conforme documento "Modelo de Processo para Aquisição de Serviços".

## 🚀 Arquitetura

```
Famba Tours
├── Website React      (localhost:3001)
│   ├── /                   → Home
│   ├── /experiencias       → Experiências
│   ├── /pacotes            → Pacotes
│   ├── /reservar           → Formulário de reserva
│   └── /sobre              → Sobre
│
└── Admin PHP          (localhost:8000)
    ├── /                   → Login
    ├── /admin/login        → Tela de login
    ├── /admin/dashboard    → Dashboard
    ├── /admin/reservas     → Gestão de reservas
    ├── /admin/orcamentos   → Gestão de orçamentos
    ├── /admin/clientes     → Gestão de clientes
    ├── /admin/pagamentos   → Gestão de pagamentos
    │
    └── /admin/api/         → REST API (JSON)
        ├── /auth/login     → POST - Fazer login
        ├── /auth/logout    → GET - Logout
        ├── /reservas       → GET/POST/PUT/DELETE
        ├── /orcamentos     → GET/POST/PUT/DELETE
        ├── /clientes       → GET/POST/PUT/DELETE
        └── /pagamentos     → GET/POST
```

## 📋 Requisitos

- **PHP 7.4+**
- **cURL** (para Firebase REST API)
- **Apache** com `mod_rewrite` (ou nginx com rewrite rules)
- **Firebase Project** com Firestore ativado
- **Credenciais Firebase** em `.env`

## 🔧 Instalação

### 1. Preparar Variáveis de Ambiente

```bash
cd admin
cp .env.example .env
```

Editar `.env`:
```
APP_ENV=development
BASE_URL=http://localhost:8000
WEBSITE_URL=http://localhost:3001
FIREBASE_PROJECT_ID=seu-projeto-id
FIREBASE_API_KEY=sua-api-key
COOKIE_DOMAIN=localhost
```

### 2. Iniciar Servidor PHP

```bash
# Opção 1: Servidor embutido (dev)
cd admin
php -S localhost:8000

# Opção 2: Apache (produção)
# Configure virtual host para /admin apontando para esta pasta
```

### 3. Testar Acesso

```
http://localhost:8000/
  → Deve redirecionar para /admin/login

http://localhost:8000/admin/login
  → Tela de login

Credenciais:
  Email: admin@fambatours.com
  Senha: admin123
```

## 📁 Estrutura de Pastas

```
admin/
├── config/
│   ├── config.php           # Configurações gerais
│   ├── auth.php             # Autenticação e sessão
│   └── firebase.php         # Integração Firebase
│
├── views/
│   ├── login.php            # Tela de login
│   ├── dashboard.php        # Dashboard
│   ├── reservas.php         # Gestão de reservas
│   ├── orcamentos.php       # Gestão de orçamentos
│   ├── clientes.php         # Gestão de clientes
│   └── pagamentos.php       # Gestão de pagamentos
│
├── .htaccess                # Roteamento Apache
├── index.php                # Ponto de entrada
├── .env                     # Variáveis de ambiente
└── README.md                # Este arquivo
```

## 🔐 Autenticação

### Login Dev Mode
```
Email: admin@fambatours.com
Senha: admin123
```

### Endpoints API

**Login**
```bash
POST /admin/api/auth/login
Content-Type: application/json

{
  "email": "admin@fambatours.com",
  "password": "admin123"
}

Response:
{
  "success": true,
  "message": "Login realizado com sucesso",
  "admin": {
    "email": "admin@fambatours.com",
    "nivel": "admin_master"
  }
}
```

**Check Auth**
```bash
GET /admin/api/auth/check

Response:
{
  "authenticated": true,
  "user": {
    "id": "admin_...",
    "email": "admin@fambatours.com",
    "nivel": "admin_master"
  }
}
```

**Logout**
```bash
GET /admin/api/auth/logout

Response:
{
  "success": true,
  "message": "Logout realizado"
}
```

## 📊 API Endpoints

### Reservas
```bash
GET    /admin/api/reservas           # Listar todas
GET    /admin/api/reservas/{id}      # Detalhes
POST   /admin/api/reservas           # Criar
PUT    /admin/api/reservas/{id}      # Atualizar
DELETE /admin/api/reservas/{id}      # Deletar
```

### Orçamentos
```bash
GET    /admin/api/orcamentos         # Listar todas
GET    /admin/api/orcamentos/{id}    # Detalhes
POST   /admin/api/orcamentos         # Criar
PUT    /admin/api/orcamentos/{id}    # Atualizar
DELETE /admin/api/orcamentos/{id}    # Deletar
```

### Clientes
```bash
GET    /admin/api/clientes           # Listar todos
GET    /admin/api/clientes/{id}      # Detalhes
POST   /admin/api/clientes           # Criar
PUT    /admin/api/clientes/{id}      # Atualizar
```

### Pagamentos
```bash
GET    /admin/api/pagamentos         # Listar todos
POST   /admin/api/pagamentos         # Registrar
```

## 🔗 Integração com React Website

O website React pode chamar os endpoints API:

```typescript
// Exemplo: React → PHP API
const response = await fetch('http://localhost:8000/admin/api/reservas', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ... }),
  credentials: 'include' // Incluir cookies de sessão
});
```

## 🛡️ Segurança

### Implementado
✅ Validação de autenticação  
✅ CORS configurado  
✅ HTTPS headers (produção)  
✅ Session timeout (1 hora)  
✅ HttpOnly cookies  
✅ CSRF protection (PHP session)  

### Não Implementado (TODO)
- [ ] 2FA (Two-Factor Authentication)
- [ ] Rate limiting
- [ ] Audit logs
- [ ] Encriptação de senhas (usar bcrypt em produção)
- [ ] Token JWT
- [ ] API key para backend

## 🚨 Troubleshooting

### "Module not found: firebase"
```
Verificar se Firebase REST API está configurada
Verificar FIREBASE_API_KEY no .env
```

### "Session not found"
```
Verificar se PHP sessions estão habilitadas
Verificar permissões da pasta /tmp (Linux)
```

### "CORS error"
```
Verificar headers CORS em config/config.php
Verificar WEBSITE_URL correto
```

### "404 não encontrado"
```
Verificar se mod_rewrite está ativado:
  apache2ctl -M | grep rewrite

Se não, ativar:
  sudo a2enmod rewrite
  sudo systemctl restart apache2
```

## 📚 Próximas Etapas

- [ ] Implementar views HTML (reservas, orçamentos, clientes, pagamentos)
- [ ] Dashboard com gráficos (Chart.js)
- [ ] Relatórios (PDF export)
- [ ] Email templates (SwiftMailer)
- [ ] WhatsApp integration (Twilio)
- [ ] Sistema de logs
- [ ] Backup automático

## 📞 Suporte

Dúvidas? Consulte:
- `config/config.php` - Configurações
- `config/auth.php` - Autenticação
- `config/firebase.php` - Firestore integration
- `index.php` - Roteamento

---

**Versão**: 1.0  
**Data**: 21 de dezembro de 2026  
**Status**: 🟡 Em desenvolvimento (MVP)
