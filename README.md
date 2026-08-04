# VocaTest® - Plataforma de Mapeamento Vocacional e Profissional

Uma plataforma web moderna e completa para mapeamento vocacional e profissional, oferecendo testes inovadores para candidatos e soluções B2B para empresas.

## 📋 Descrição do Projeto

VocaTest® é uma plataforma SaaS que oferece três testes vocacionais complementares:

- **Mapa de Interesses Profissionais (VocaInterest™)**: Identifica seus interesses profissionais em 5-10 minutos
- **Estilos de Trabalho (VocaStyle™)**: Analisa seu comportamento e comunicação em 5-10 minutos
- **Perfil Profissional 360 (VocaSkills™)**: Avalia competências, valores e personalidade em 15-20 minutos

### Modelos de Negócio

**B2C - Candidatos**: Pessoas podem fazer testes gratuitamente e acessar seus resultados com recomendações de carreira.

**B2B - Empresas**: Empresas contratam planos de subscrição para aplicar testes com seus colaboradores e obter análises de equipe.

## 🛠 Tecnologias Utilizadas

- **Frontend**: React 19, Tailwind CSS 4, TypeScript
- **Backend**: Express 4, tRPC 11, Node.js
- **Banco de Dados**: MySQL/TiDB com Drizzle ORM
- **Autenticação**: Manus OAuth
- **Testes**: Vitest
- **Build**: Vite, esbuild
- **Gerenciador de Pacotes**: pnpm

## 📦 Instalação

### Pré-requisitos

- Node.js 18+ e pnpm
- MySQL 8.0+ ou TiDB
- Git

### Passos de Instalação

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/teste-vocacional-web.git
   cd teste-vocacional-web
   ```

2. **Instale as dependências**:
   ```bash
   pnpm install
   ```

3. **Configure as variáveis de ambiente**:
   ```bash
   cp .env.example .env
   ```
   Edite o arquivo `.env` com suas credenciais:
   - `DATABASE_URL`: String de conexão MySQL
   - `JWT_SECRET`: Chave secreta para JWT
   - Variáveis de OAuth do Manus
   - Outras configurações necessárias

4. **Configure o banco de dados**:
   ```bash
   pnpm db:push
   ```

## 🚀 Execução

### Desenvolvimento

```bash
pnpm run dev
```

O servidor iniciará em `http://localhost:3000`.

### Build para Produção

```bash
pnpm run build
```

### Iniciar em Produção

```bash
pnpm run start
```

## 📝 Estrutura do Projeto

```
teste-vocacional-web/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── pages/            # Páginas principais
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── lib/              # Utilitários e dados
│   │   ├── hooks/            # Custom React hooks
│   │   └── contexts/         # React contexts
│   └── public/               # Arquivos estáticos
├── server/                    # Backend Express
│   ├── routers.ts            # Rotas tRPC
│   ├── db.ts                 # Helpers de banco de dados
│   └── _core/                # Infraestrutura do servidor
├── drizzle/                   # Schema e migrações do banco
├── shared/                    # Código compartilhado
└── vitest.config.ts          # Configuração de testes
```

## 🔑 Funcionalidades Principais

### Para Candidatos

- ✅ Realização de testes vocacionais
- ✅ Visualização de resultados detalhados
- ✅ Recomendações de carreira personalizadas
- ✅ Download de resultados em PDF
- ✅ Compartilhamento via WhatsApp

### Para Empresas

- ✅ Cadastro e gerenciamento de empresas
- ✅ Planos de subscrição (Starter e Pro)
- ✅ Aplicação de testes com colaboradores
- ✅ Dashboard com análise de resultados
- ✅ Exportação de dados em CSV
- ✅ Filtros e busca avançada

### Para Administrador

- ✅ Gerenciamento de empresas
- ✅ Gerenciamento de subscrições e pagamentos
- ✅ Visualização de todos os resultados
- ✅ Relatórios e análises
- ✅ Exportação de dados

## 🧪 Testes

Execute os testes automatizados:

```bash
pnpm test
```

Verificar tipos TypeScript:

```bash
pnpm check
```

## 📋 Configuração

### Variáveis de Ambiente Obrigatórias

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | String de conexão do banco de dados MySQL |
| `JWT_SECRET` | Chave secreta para assinar tokens JWT |
| `VITE_APP_ID` | ID da aplicação Manus OAuth |
| `OAUTH_SERVER_URL` | URL do servidor OAuth Manus |
| `VITE_OAUTH_PORTAL_URL` | URL do portal de login Manus |

### Variáveis de Ambiente Opcionais

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `NODE_ENV` | Ambiente de execução | `development` |
| `VITE_APP_TITLE` | Título da aplicação | `VocaTest®` |
| `VITE_APP_LOGO` | URL do logo | - |

## 🚢 Deploy

### Vercel

1. **Conecte seu repositório GitHub ao Vercel**
2. **Configure as variáveis de ambiente** no painel do Vercel
3. **Deploy automático** será acionado a cada push para `main`

### Outras Plataformas

O projeto está pronto para deploy em qualquer plataforma Node.js:
- Railway
- Render
- Heroku
- AWS
- DigitalOcean

Certifique-se de:
- Definir `NODE_ENV=production`
- Configurar todas as variáveis de ambiente
- Executar `pnpm db:push` antes do deploy
- Usar `pnpm run build && pnpm run start`

## 📊 Planos de Subscrição

### Starter
- **Preço**: R$ 250/mês
- **Testes**: 50 testes por mês
- **Ideal para**: Pequenas empresas e startups

### Pro
- **Preço**: R$ 500/mês
- **Testes**: 150 testes por mês
- **Ideal para**: Empresas em crescimento

## 🔒 Conformidade Legal

- ✅ Termos de LGPD implementados
- ✅ Linguagem neutra (sem afirmações absolutas)
- ✅ Sem terminologia psicológica restrita
- ✅ Política de privacidade clara

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## 📞 Suporte

Para suporte, envie um email para suporte@vocatest.com.br ou abra uma issue no GitHub.

## 🎯 Roadmap

- [ ] Integração com LinkedIn
- [ ] Testes em múltiplos idiomas
- [ ] API pública para integrações
- [ ] Aplicativo mobile
- [ ] Análise de tendências de mercado
- [ ] Gamificação de resultados

## 👨‍💻 Autor

VocaTest® - Desenvolvido com ❤️ para ajudar pessoas a encontrar sua vocação profissional.

---

**Versão**: 1.0.0  
**Última atualização**: Agosto de 2026
