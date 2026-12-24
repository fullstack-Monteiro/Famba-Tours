# 🚀 Guia de Deploy - Famba Tours no Vercel

## 📋 O que é Vercel?

Vercel é uma plataforma de hospedagem gratuita e rápida para sites React, Next.js e estáticos.

---

## 🛠️ Pré-Requisitos

Antes de começar, você precisa ter:

- ✅ Conta no GitHub (já tem)
- ✅ Projeto React no GitHub (já feito)
- ✅ Conta no Vercel (criar em https://vercel.com)

---

## 📝 Passo 1: Criar Conta no Vercel

1. Abra https://vercel.com
2. Clique em **"Sign Up"** (Criar Conta)
3. Escolha **"Continue with GitHub"** 
4. Autorize Vercel a acessar seu GitHub
5. Pronto! Conta criada ✅

---

## 🔗 Passo 2: Importar Projeto do GitHub

### Via Dashboard do Vercel:

1. Acesse https://vercel.com/dashboard
2. Clique em **"+ New Project"** (Novo Projeto)
3. Clique em **"Import Git Repository"**
4. Procure por **"Famba-Tours"** (ou FAMBA-TOURS)
5. Selecione o repositório
6. Clique em **"Import"**

---

## ⚙️ Passo 3: Configurar Projeto

Após importar, você verá a tela de configuração:

### Framework
- **Framework Preset**: Vite ✅ (já deve estar pré-selecionado)
- Se não aparecer, deixe em branco (Vercel detecta automaticamente)

### Root Directory
- **Root Directory**: `.` (ponto - raiz do projeto)

### Build Command
```
npm run build
```

### Output Directory
```
dist
```

### Environment Variables (Variáveis de Ambiente)

Clique em **"Add Environment Variable"** e adicione:

#### 1. Firebase Project ID
- **Name**: `VITE_FIREBASE_PROJECT_ID`
- **Value**: `big-mode-p3zd3`

#### 2. Firebase API Key
- **Name**: `VITE_FIREBASE_API_KEY`
- **Value**: `AIzaSyCuCpoesLS0FmCbAMlTIlvZJeHJPcdCE8c`

#### 3. Firebase Auth Domain
- **Name**: `VITE_FIREBASE_AUTH_DOMAIN`
- **Value**: `big-mode-p3zd3.firebaseapp.com`

#### 4. Firebase Database ID
- **Name**: `VITE_FIREBASE_DATABASE_ID`
- **Value**: `ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c`

> 🔒 **IMPORTANTE**: Estas são variáveis públicas (VITE_). Não inclua secrets aqui.

---

## 🚀 Passo 4: Fazer Deploy

1. Clique em **"Deploy"** (botão azul no canto inferior direito)
2. Aguarde... (leva 2-5 minutos)
3. Vercel começará a:
   - Instalar dependências (`npm install`)
   - Compilar o projeto (`npm run build`)
   - Fazer upload para servidor
   - Gerar URL pública

### Você verá:
```
✅ Build Successful
🎉 Deployed to: https://famba-tours.vercel.app
```

---

## 🌐 Passo 5: Acessar Site Publicado

Após deploy bem-sucedido:

- **URL do Site**: `https://famba-tours.vercel.app` (ou similar)
- Vercel gera automaticamente um domínio
- Compartilhe este link com clientes/turistas

---

## 📱 Testar Site Publicado

1. Abra https://famba-tours.vercel.app (ou sua URL)
2. Teste funcionalidades:
   - Homepage carrega ✅
   - Menu funciona ✅
   - Experiências aparecem ✅
   - Pacotes aparecem ✅
   - Botões "Solicitar Orçamento" funcionam ✅
   - Responsivo no mobile ✅

---

## 🔄 Futuras Atualizações

Quando você fizer mudanças no código:

1. Edite os arquivos localmente
2. Teste com `npm run dev`
3. Faça commit: `git add . && git commit -m "Sua mensagem"`
4. Faça push: `git push origin main`
5. Vercel detecta automaticamente e faz deploy novamente!

---

## 🆓 Domínio Gratuito (Opcional)

### Usar domínio personalizado (ex: www.famba-tours.com):

1. No dashboard Vercel, vá para **Settings** > **Domains**
2. Clique em **"Add Domain"**
3. Digite seu domínio
4. Siga instruções para apontar DNS
5. Pronto! Site em seu domínio 🎉

---

## ❌ Erros Comuns e Soluções

### Erro: "Build Failed"
- ✅ Verifique se todas as variáveis de ambiente estão corretas
- ✅ Teste localmente: `npm run build`
- ✅ Veja o log de erro no Vercel para mais detalhes

### Erro: "Module not found"
- ✅ Execute localmente: `npm install`
- ✅ Faça commit de `package-lock.json`
- ✅ Push para GitHub novamente

### Site branco/sem conteúdo
- ✅ Abra DevTools (F12) > Console
- ✅ Procure por erros vermelhos
- ✅ Verifique se Firebase está carregando

### Variáveis de ambiente não funcionam
- ✅ Redeploy no Vercel (Settings > Deployments > Redeploy)
- ✅ Use `console.log(import.meta.env.VITE_*)` para debug

---

## 📊 Dashboard Vercel

Depois de publicado, você pode:

- **Ver Analytics**: Visitantes, performance, etc.
- **Editar Configurações**: Settings > General
- **Ver Logs**: Deployments > Log
- **Revertir Versão Anterior**: Deployments > Rollback
- **Adicionar Domínio**: Settings > Domains
- **Configurar SSL**: Automático ✅

---

## 🎯 Checklist Final

Antes de fazer deploy, verifique:

- [ ] Código testado localmente com `npm run dev`
- [ ] Sem erros no console
- [ ] `npm run build` funciona sem erros
- [ ] Todas as imagens carregam
- [ ] Site responsivo (mobile + desktop)
- [ ] Links funcionam
- [ ] Firebase conectando (ver dados carregando)
- [ ] Git repository sincronizado

---

## 📞 Suporte

Se tiver problemas:

1. **Vercel Docs**: https://vercel.com/docs
2. **Build Logs**: Dashboard > Deployments > Log
3. **Console do Browser**: F12 > Console

---

## 🎉 Pronto!

Seu site React estará **ao vivo na internet** em alguns minutos! 🚀

**URL de exemplo**: `https://famba-tours.vercel.app`

Compartilhe o link com turistas e clientes! 📱

---

## 📝 Notas Importantes

> ⚠️ **NÃO inclua** na URL do Vercel:
> - Painel Admin PHP (fica em localhost:8000)
> - Banco de dados local
> - Arquivos `.env` com secrets

> ✅ **O Vercel hospeda**:
> - React Website (site público)
> - Arquivos estáticos
> - Conecta ao Firebase na nuvem

> 💡 **Próximo**: Se quiser hospedar o painel admin, considere:
> - Heroku, Railway ou Render (PHP)
> - Ou reescrever em Node.js/Next.js

---

**Data**: 21 de Dezembro de 2026
**Versão**: 1.0
**Status**: ✅ Pronto para Deploy
