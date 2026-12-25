# 📸 Vercel - Guia Passo a Passo com Capturas

## 🎯 Objetivo
Deploy do site React (Famba Tours) no Vercel em 10 passos

---

## ✅ PASSO 1: Verificar Repositório no GitHub

**O que fazer:**
1. Abra https://github.com/fullstack-Monteiro/Famba-Tours
2. Verifique se o código está lá
3. Branch principal deve ser **main**

**Esperado ver:**
```
✅ Repository FAMBA-TOURS
✅ Branch: main
✅ Commits: vários
✅ Arquivos: package.json, src/, public/
```

**Se não está tudo isso:**
```bash
cd seu-projeto
git add .
git commit -m "Preparar para deploy"
git push origin main
```

---

## ✅ PASSO 2: Criar Conta no Vercel

**URL**: https://vercel.com

**O que fazer:**
1. Clique em **"Sign Up"** (canto superior direito)
2. Escolha **"Continue with GitHub"**
3. Authorize Vercel (clique em "Authorize")
4. Preencha nome completo (opcional)
5. Clique em **"Continue"**

**Esperado ver:**
```
✅ Email confirmado
✅ Conta criada
✅ Redirecionado para Dashboard
```

---

## ✅ PASSO 3: Acessar Dashboard Vercel

**URL**: https://vercel.com/dashboard

**O que fazer:**
1. Faça login se necessário
2. Você verá a página com **"+ New Project"**

**Esperado ver:**
```
┌─────────────────────────────┐
│  Vercel Dashboard           │
│  Projects  Settings  Team   │
│                             │
│  [+ New Project]            │
│  (vazio se primeira vez)    │
└─────────────────────────────┘
```

---

## ✅ PASSO 4: Criar Novo Projeto

**O que fazer:**
1. Clique em **"+ New Project"** (botão azul)
2. Você verá opções de importação

**Esperado ver:**
```
┌─────────────────────────────┐
│  Select Source              │
│  ☑ GitHub                   │
│  ☐ GitLab                   │
│  ☐ Bitbucket                │
│  [Import Git Repository]    │
└─────────────────────────────┘
```

---

## ✅ PASSO 5: Autorizar GitHub

**O que fazer:**
1. Clique em **"Import Git Repository"**
2. GitHub pedirá autorização novamente
3. Clique em **"Authorize"**

**Esperado ver:**
```
✅ GitHub conectado
✅ Lista de seus repositórios aparece
```

---

## ✅ PASSO 6: Selecionar Repositório

**O que fazer:**
1. Na lista de repositórios, procure **"Famba-Tours"**
2. Ou coloque na busca: `Famba`
3. Clique no repositório

**Esperado ver:**
```
fullstack-Monteiro/Famba-Tours
└─ Main Branch
└─ Last updated: (data de hoje)

[Import]
```

---

## ✅ PASSO 7: Importar Projeto

**O que fazer:**
1. Clique em **"Import"** (botão azul)

**Aguarde:**
- Vercel busca informações do repositório
- Detecta que é um projeto **Vite**
- Mostra tela de configuração

---

## ✅ PASSO 8: Configurar Projeto

**Tela que você verá:**

```
┌────────────────────────────────────┐
│  Import Project                    │
│                                    │
│  Project Name: Famba-Tours         │
│  Framework Preset: Vite            │
│  Root Directory: .                 │
│                                    │
│  Build Command: npm run build      │
│  Output Directory: dist            │
│                                    │
│  Environment Variables:            │
│  [+ Add]                           │
│                                    │
│  [Deploy]                          │
└────────────────────────────────────┘
```

**O que fazer:**
1. **Project Name**: `famba-tours` ✅ (ou deixe padrão)
2. **Framework**: `Vite` ✅ (detectado automaticamente)
3. **Root Directory**: `.` ✅
4. **Build Command**: `npm run build` ✅
5. **Output Directory**: `dist` ✅

---

## ✅ PASSO 9: Adicionar Variáveis de Ambiente

**O que fazer:**
1. Clique em **"+ Add"** (perto de Environment Variables)
2. Adicione cada variável:

### Variável 1:
```
Name: VITE_FIREBASE_PROJECT_ID
Value: big-mode-p3zd3
[✓] Add
```

### Variável 2:
```
Name: VITE_FIREBASE_API_KEY
Value: AIzaSyCuCpoesLS0FmCbAMlTIlvZJeHJPcdCE8c
[✓] Add
```

### Variável 3:
```
Name: VITE_FIREBASE_AUTH_DOMAIN
Value: big-mode-p3zd3.firebaseapp.com
[✓] Add
```

### Variável 4:
```
Name: VITE_FIREBASE_DATABASE_ID
Value: ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c
[✓] Add
```

**Esperado ver:**
```
✅ 4 variáveis adicionadas
✅ Nenhuma está em vermelho (erro)
```

---

## ✅ PASSO 10: Fazer Deploy

**O que fazer:**
1. Clique em **"Deploy"** (botão azul grande)
2. **AGUARDE** (2-5 minutos)

**Vercel fará:**
```
⏳ Cloning git repository
⏳ Installing dependencies (npm install)
⏳ Running build (npm run build)
⏳ Uploading to servers
✅ Build successful
✅ Deployment complete
```

**Esperado ver:**
```
┌────────────────────────────────────┐
│  🎉 Deployment Successful!        │
│                                    │
│  URL: https://famba-tours.vercel.app
│                                    │
│  [Visit] [Copy Link]              │
└────────────────────────────────────┘
```

---

## ✅ PASSO 11: Testar Site Publicado

**O que fazer:**
1. Clique em **"Visit"** (ou copie o link)
2. Aguarde página carregar (pode levar 10s primeira vez)

**Testar:**
```
✅ Homepage carrega
✅ Menu funciona (clique em links)
✅ Experiências aparecem
✅ Pacotes aparecem
✅ Botão "Solicitar Orçamento" funciona
✅ Responsivo no mobile
✅ Sem erros no console (F12)
```

**Se tudo ok:**
```
🎉 SEU SITE ESTÁ ONLINE!
URL: https://famba-tours.vercel.app
Compartilhe com clientes/turistas!
```

---

## 🆘 Problemas Durante Deploy

### Problema: "Build Failed"

**Solução:**
1. Vercel Dashboard > Deployments > [seu deploy]
2. Clique em **"Build Logs"**
3. Procure pela linha em vermelho
4. Veja qual erro apareceu
5. Corrija localmente e faça push novamente

### Problema: Variáveis não funcionam

**Solução:**
1. Vercel Dashboard > Settings > Environment Variables
2. Verifique se tem 4 variáveis
3. Se não, adicione novamente
4. Clique em **"Redeploy"** (Deployments > ...)

### Problema: "Module not found"

**Solução:**
```bash
# Localmente:
npm install
npm run build

# Se passar, fazer push:
git add .
git commit -m "Fix: install dependencies"
git push origin main
```

### Problema: Site branco/vazio

**Solução:**
1. Abra DevTools: F12
2. Vá para **Console** (aba)
3. Procure por mensagens em vermelho
4. Pode ser Firebase não conectando
5. Verificar variáveis de ambiente

---

## 🔄 Atualizar Site Depois

Quando precisar fazer mudanças:

**Localmente:**
```bash
# 1. Edite os arquivos
# 2. Teste
npm run dev

# 3. Se tudo ok, faça commit
git add .
git commit -m "Descrição da mudança"

# 4. Push para GitHub
git push origin main
```

**Vercel detectará automaticamente:**
```
✅ GitHub push detectado
✅ Build iniciado
✅ Deploy em 2-5 minutos
✅ Site atualizado
```

---

## 📊 Monitorar Site Publicado

**Ir para:** https://vercel.com/dashboard

**Ver:**
- **Deployments**: Histórico de deploys
- **Analytics**: Visitantes, performance
- **Settings**: Configurações gerais
- **Domains**: Domínio personalizado
- **Logs**: Erros em tempo real

---

## 🌐 Adicionar Domínio Personalizado (Opcional)

Se tiver um domínio (ex: www.famba-tours.com):

**Dashboard > Settings > Domains**

```
1. Clique: "+ Add Domain"
2. Digite: seu domínio
3. Vercel mostrará registros DNS
4. Adicione em seu registrador de domínio
5. Aguarde 24-48h propagação
6. Pronto! 🎉
```

---

## ✨ Resultado Final

```
✅ Site online: https://famba-tours.vercel.app
✅ Rápido (CDN global)
✅ Seguro (HTTPS automático)
✅ Sem custos (plano gratuito)
✅ Atualizar com git push
✅ Analytics incluído
✅ Suporte 24/7
```

---

## 📝 Checklist Final

Antes de considerar completo:

```
[ ] Conta Vercel criada
[ ] Repositório importado
[ ] 4 variáveis adicionadas
[ ] Deploy concluído ✅
[ ] Site acessível online
[ ] Homepage carrega
[ ] Menu funciona
[ ] Experiências aparecem
[ ] Firebase conecta
[ ] Sem erros no console
[ ] Responsivo no mobile
[ ] Link compartilhado com cliente
```

---

## 🎉 PRONTO!

Seu site Famba Tours está **ONLINE** e acessível em:

```
🌐 https://famba-tours.vercel.app
```

**Próximos passos:**
1. Compartilhe o link
2. Receba feedback
3. Faça melhorias
4. Atualize via Git
5. Vercel redeploy automaticamente

---

**Data**: 21 de Dezembro de 2026  
**Versão**: 1.0  
**Status**: ✅ Pronto para Usar  
**Tempo Estimado**: 10 minutos
