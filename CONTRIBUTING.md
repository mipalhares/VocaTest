# Guia de Contribuição - VocaTest®

Obrigado por considerar contribuir para VocaTest®! Este documento fornece diretrizes e instruções para contribuir com o projeto.

## Código de Conduta

- Seja respeitoso com todos os contribuidores
- Não tolere discriminação ou assédio
- Foque em críticas construtivas
- Respeite a privacidade dos usuários

## Como Contribuir

### 1. Reportar Bugs

Antes de criar um relatório de bug, verifique se o problema já foi reportado. Se você encontrar um bug:

- **Use um título claro e descritivo**
- **Descreva os passos exatos para reproduzir o problema**
- **Forneça exemplos específicos para demonstrar os passos**
- **Descreva o comportamento observado**
- **Explique qual era o comportamento esperado**
- **Inclua screenshots se possível**

### 2. Sugerir Melhorias

Sugestões de melhorias são bem-vindas! Para sugerir uma melhoria:

- **Use um título claro e descritivo**
- **Forneça uma descrição detalhada da melhoria sugerida**
- **Liste exemplos de como essa melhoria seria usada**
- **Explique por que essa melhoria seria útil**

### 3. Pull Requests

- Siga o guia de estilo do projeto
- Inclua testes apropriados
- Atualize a documentação conforme necessário
- Termine todos os arquivos com uma nova linha

## Guia de Estilo

### Git Commits

Use commits semânticos com o seguinte formato:

```
<tipo>: <descrição>

<corpo (opcional)>

<rodapé (opcional)>
```

Tipos válidos:
- `feat`: Uma nova funcionalidade
- `fix`: Uma correção de bug
- `docs`: Mudanças apenas na documentação
- `style`: Mudanças que não afetam o significado do código
- `refactor`: Mudança de código que não corrige um bug nem adiciona uma funcionalidade
- `perf`: Mudança de código que melhora a performance
- `test`: Adição de testes ou correção de testes existentes
- `chore`: Mudanças em ferramentas de build, dependências, etc.

Exemplos:
```
feat: adicionar autenticação com Google
fix: corrigir validação de email no formulário
docs: atualizar instruções de instalação
```

### TypeScript

- Use tipos explícitos sempre que possível
- Evite usar `any`
- Use interfaces para estruturas de dados
- Documente funções complexas com JSDoc

### React

- Use componentes funcionais com hooks
- Nomeie componentes com PascalCase
- Use props tipadas
- Mantenha componentes pequenos e focados

### Testes

- Escreva testes para novas funcionalidades
- Mantenha a cobertura de testes acima de 80%
- Use Vitest para testes unitários
- Nomeie testes descritivamente

## Processo de Desenvolvimento

1. **Fork o repositório**
2. **Crie uma branch para sua feature** (`git checkout -b feature/AmazingFeature`)
3. **Commit suas mudanças** (`git commit -m 'feat: add AmazingFeature'`)
4. **Push para a branch** (`git push origin feature/AmazingFeature`)
5. **Abra um Pull Request**

## Configuração do Ambiente

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/teste-vocacional-web.git
cd teste-vocacional-web

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
cp .env.example .env

# Inicie o servidor de desenvolvimento
pnpm run dev
```

## Executando Testes

```bash
# Executar todos os testes
pnpm test

# Executar testes em modo watch
pnpm test --watch

# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format
```

## Dúvidas?

- Abra uma issue com a tag `question`
- Envie um email para suporte@vocatest.com.br
- Consulte a documentação no README.md

## Licença

Ao contribuir para VocaTest®, você concorda que suas contribuições serão licenciadas sob a MIT License.

---

Obrigado por contribuir para VocaTest®! 🎉
