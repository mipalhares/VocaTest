# Guia de Deployment - VocaTest®

Este documento fornece instruções detalhadas para fazer deploy da aplicação VocaTest® em diferentes plataformas.

## 📋 Pré-requisitos

- Node.js 18+
- pnpm
- Variáveis de ambiente configuradas (veja `.env.example`)
- Banco de dados MySQL 8.0+ ou TiDB

## 🚀 Deploy no Vercel

### Passo 1: Preparar o Repositório

```bash
# Certifique-se de que o código está no GitHub
git push origin main
```

### Passo 2: Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione seu repositório GitHub
4. Clique em "Import"

### Passo 3: Configurar Variáveis de Ambiente

No dashboard do Vercel:

1. Vá para "Settings" → "Environment Variables"
2. Adicione todas as variáveis do `.env.example`:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `VITE_APP_ID`
   - `OAUTH_SERVER_URL`
   - `VITE_OAUTH_PORTAL_URL`
   - E todas as outras listadas em `.env.example`

### Passo 4: Deploy

1. Clique em "Deploy"
2. Aguarde a conclusão do build
3. Seu site estará disponível em `https://seu-projeto.vercel.app`

## 🐳 Deploy com Docker

### Criar Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar package files
COPY package.json pnpm-lock.yaml ./

# Instalar dependências
RUN pnpm install --frozen-lockfile

# Copiar código
COPY . .

# Build
RUN pnpm run build

# Expor porta
EXPOSE 3000

# Iniciar aplicação
CMD ["pnpm", "run", "start"]
```

### Build e Run

```bash
# Build da imagem
docker build -t vocatest:latest .

# Executar container
docker run -p 3000:3000 \
  -e DATABASE_URL="mysql://..." \
  -e JWT_SECRET="..." \
  vocatest:latest
```

## ☁️ Deploy no Railway

1. Acesse [railway.app](https://railway.app)
2. Clique em "New Project"
3. Selecione "Deploy from GitHub"
4. Escolha seu repositório
5. Configure as variáveis de ambiente
6. Railway fará o deploy automaticamente

## 🚀 Deploy no Render

1. Acesse [render.com](https://render.com)
2. Clique em "New +" → "Web Service"
3. Conecte seu repositório GitHub
4. Configure:
   - **Build Command**: `pnpm install && pnpm run build`
   - **Start Command**: `pnpm run start`
5. Adicione variáveis de ambiente
6. Clique em "Create Web Service"

## 🏠 Deploy em Servidor Próprio

### Pré-requisitos

- Servidor com Node.js 18+
- MySQL 8.0+ instalado
- Nginx ou Apache como reverse proxy
- SSL/TLS configurado

### Passos

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/teste-vocacional-web.git
   cd teste-vocacional-web
   ```

2. **Instale dependências**:
   ```bash
   pnpm install
   ```

3. **Configure variáveis de ambiente**:
   ```bash
   cp .env.example .env
   # Edite .env com suas configurações
   ```

4. **Configure o banco de dados**:
   ```bash
   pnpm db:push
   ```

5. **Build**:
   ```bash
   pnpm run build
   ```

6. **Configure PM2** (para manter a aplicação rodando):
   ```bash
   npm install -g pm2
   pm2 start "pnpm run start" --name vocatest
   pm2 save
   pm2 startup
   ```

7. **Configure Nginx**:
   ```nginx
   server {
     listen 80;
     server_name seu-dominio.com;
     
     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

8. **Configure SSL com Let's Encrypt**:
   ```bash
   certbot --nginx -d seu-dominio.com
   ```

## 📊 Monitoramento

### Logs

```bash
# Ver logs em tempo real
pm2 logs vocatest

# Ver logs históricos
pm2 logs vocatest --lines 100
```

### Health Check

Adicione um endpoint de health check:

```bash
curl https://seu-dominio.com/api/health
```

## 🔄 Atualizações

### Atualizar em Produção

```bash
# Pull das mudanças
git pull origin main

# Instale dependências atualizadas
pnpm install

# Execute migrações do banco se necessário
pnpm db:push

# Build
pnpm run build

# Restart da aplicação
pm2 restart vocatest
```

## 🚨 Troubleshooting

### Erro: "Cannot find module"

```bash
# Limpe cache e reinstale
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Database connection failed"

- Verifique se a string de conexão está correta
- Certifique-se de que o banco de dados está rodando
- Verifique credenciais e permissões

### Erro: "Build failed"

```bash
# Verifique tipos TypeScript
pnpm check

# Verifique se há erros de lint
pnpm format
```

## 📝 Checklist de Deploy

- [ ] Variáveis de ambiente configuradas
- [ ] Banco de dados criado e migrado
- [ ] Build local testado (`pnpm run build`)
- [ ] Testes passando (`pnpm test`)
- [ ] TypeScript sem erros (`pnpm check`)
- [ ] README.md atualizado
- [ ] Versão do package.json incrementada
- [ ] Git tags criadas
- [ ] Backup do banco de dados feito

## 🆘 Suporte

Para problemas durante o deploy:

1. Verifique os logs
2. Consulte a documentação do README.md
3. Abra uma issue no GitHub
4. Envie um email para suporte@vocatest.com.br

---

**Última atualização**: Agosto de 2026
