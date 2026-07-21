# Guia de Teste - Fluxo Completo

## Pré-requisitos
1. Ter acesso ao admin dashboard
2. Criar uma empresa de teste com senha

## Passos para Testar

### 1. Criar Empresa de Teste no Admin Dashboard
- [ ] Acessar "Painel ADM"
- [ ] Ir para "Adicionar Empresa"
- [ ] Digitar nome: "Empresa Teste"
- [ ] Clicar em "Gerar Senha"
- [ ] Copiar a senha gerada (ex: ABC12345)
- [ ] Clicar em "Adicionar"
- [ ] Verificar se aparece mensagem de sucesso com a senha

### 2. Testar Fluxo RIASEC
- [ ] Clicar em "Fazer Teste"
- [ ] Selecionar "Teste Rápido (RIASEC)"
- [ ] Digitar a senha gerada (ex: ABC12345)
- [ ] Clicar em "Acessar Teste"
- [ ] Verificar se avança para seleção de empresa
- [ ] Digitar "Empresa Teste"
- [ ] Marcar "Autorizo o compartilhamento"
- [ ] Clicar em "Continuar"
- [ ] Preencher formulário com dados de teste
- [ ] Responder as 10 perguntas RIASEC
- [ ] Verificar se mostra resultado com perfil RIASEC
- [ ] Clicar em "Compartilhar no WhatsApp"
- [ ] Verificar se abre WhatsApp com mensagem

### 3. Testar Fluxo Talentview 3D
- [ ] Clicar em "Fazer Teste"
- [ ] Selecionar "Teste Completo (Talentview 3D)"
- [ ] Digitar a mesma senha
- [ ] Clicar em "Acessar Teste"
- [ ] Digitar "Empresa Teste"
- [ ] Marcar "Autorizo o compartilhamento"
- [ ] Clicar em "Continuar"
- [ ] Preencher formulário com dados diferentes
- [ ] Responder as 53 perguntas (2 frases cada)
- [ ] Verificar se mostra resultado com perfil Talentview 3D
- [ ] Verificar gráficos de Competências, Valores e Personalidade

### 4. Verificar Admin Dashboard
- [ ] Selecionar "Empresa Teste" na lista
- [ ] Verificar se aparecem 2 resultados (RIASEC e Talentview 3D)
- [ ] Verificar se coluna "Tipo" mostra badges corretas
- [ ] Verificar se coluna "Perfil" mostra os perfis corretos
- [ ] Clicar em "CSV" para exportar dados
- [ ] Verificar se arquivo contém ambos os testes

### 5. Testar Validações
- [ ] Tentar acessar com senha incorreta → deve mostrar erro
- [ ] Tentar continuar sem preencher empresa → deve mostrar alerta
- [ ] Tentar continuar sem marcar autorização → deve mostrar alerta
- [ ] Tentar continuar sem preencher formulário → deve mostrar erros

## Checklist Final
- [ ] Senhas são geradas corretamente
- [ ] Validação de senha funciona
- [ ] Ambos os testes funcionam
- [ ] Resultados são salvos no banco
- [ ] Admin dashboard exibe dados corretamente
- [ ] Exportação CSV funciona
- [ ] Compartilhamento WhatsApp funciona
- [ ] Sem erros no console
- [ ] Sem erros de TypeScript
