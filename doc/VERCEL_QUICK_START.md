# ⚡ Vercel - Quick Start (Guia Rápido)

## 🚀 Deploy em 5 Minutos

### 1️⃣ Criar Conta Vercel
```
Ir para: https://vercel.com
Clicar: "Sign Up"
Escolher: "Continue with GitHub"
```

### 2️⃣ Importar Repositório
```
1. Dashboard > "+ New Project"
2. Procurar: "Famba-Tours" ou "FAMBA-TOURS"
3. Clicar: "Import"
```

### 3️⃣ Configurar Variáveis
```
Adicionar estas 4 variáveis:

VITE_FIREBASE_PROJECT_ID = big-mode-p3zd3

VITE_FIREBASE_API_KEY = AIzaSyCuCpoesLS0FmCbAMlTIlvZJeHJPcdCE8c

VITE_FIREBASE_AUTH_DOMAIN = big-mode-p3zd3.firebaseapp.com

VITE_FIREBASE_DATABASE_ID = ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c
```

### 4️⃣ Deploy
```
Clicar: "Deploy"
Aguardar: 2-5 minutos
```

### 5️⃣ Pronto! 🎉
```
Seu site em: https://famba-tours.vercel.app
(ou similar)
```

---

## 🔗 URLs Importantes

| O quê | Onde |
|------|------|
| Criar Conta | https://vercel.com |
| Dashboard | https://vercel.com/dashboard |
| Docs | https://vercel.com/docs |
| GitHub | https://github.com/fullstack-Monteiro/Famba-Tours |

---

## 🛠️ Variáveis de Ambiente

Copiar e colar no Vercel:

```env
VITE_FIREBASE_PROJECT_ID=big-mode-p3zd3
VITE_FIREBASE_API_KEY=AIzaSyCuCpoesLS0FmCbAMlTIlvZJeHJPcdCE8c
VITE_FIREBASE_AUTH_DOMAIN=big-mode-p3zd3.firebaseapp.com
VITE_FIREBASE_DATABASE_ID=ai-studio-fambatoursturism-3518cf9d-ecf8-4867-b068-a886051f3e4c
```

---

## ✅ Checklist

Antes de fazer Deploy:

- [ ] Testei localmente: `npm run dev` ✅
- [ ] Sem erros: `npm run build` ✅
- [ ] Código está no GitHub (main branch)
- [ ] Conta Vercel criada
- [ ] Prontos para Deploy!

---

## ❌ Problemas Comuns

| Problema | Solução |
|----------|---------|
| Build falha | Ver log > Vercel Dashboard > Deployments |
| Variáveis não funcionam | Redeploy no Vercel |
| Site branco | F12 > Console > Procurar erros |
| Firebase não conecta | Verificar variáveis de ambiente |
| 404 ao recarregar página | Usar React Router (já configurado ✅) |

---

## 🔄 Atualizar Site

Quando mudar o código:

```bash
git add .
git commit -m "Descrição da mudança"
git push origin main
```

**Pronto!** Vercel redeploy automaticamente ✅

---

## 🌐 Domínio Personalizado (Opcional)

Se tiver domínio (ex: www.famba-tours.com):

1. Vercel Dashboard > Settings > Domains
2. Clicar: "+ Add Domain"
3. Digitar domínio
4. Seguir instruções DNS
5. Pronto! 🎉

---

## 📊 Monitorar Site

Após Deploy:

- **Analytics**: Dashboard > Analytics (visitantes, performance)
- **Logs**: Deployments > Log (erros de build/runtime)
- **Health**: Sempre verde ✅ = tudo funcionando
- **Domínio**: Settings > Domains

---

## 🆘 Suporte Rápido

```
Erro no Build?
└─ Ver: Dashboard > Deployments > [seu deploy] > Log

Erro no Site?
└─ Pressionar F12 no navegador > Console > Procurar vermelho

Firebase não funciona?
└─ Verificar: Variáveis de ambiente corretas?

Site lento?
└─ Dashboard > Analytics > Performance Metrics
```

---

## 🎯 Resultado Final

Seu site:
- ✅ Online 24/7
- ✅ Rápido (CDN global)
- ✅ Seguro (HTTPS automático)
- ✅ Escalável (crescimento automático)
- ✅ Gratuito

**URL**: `https://famba-tours.vercel.app`

Compartilhe com turistas! 🌍

---

## 📱 Testar Site

```
1. Abrir: https://famba-tours.vercel.app
2. Testar:
   - Homepage carrega ✅
   - Menu funciona ✅
   - Experiências aparecem ✅
   - Responsivo (mobile) ✅
   - Firebase conecta ✅
3. Pronto! 🎉
```

---

**Versão**: 1.0  
**Data**: 21 de Dezembro de 2026  
**Status**: 🚀 Pronto para Deploy
