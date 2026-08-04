# Mapeamento de Refatoração VocaTest® - Conformidade Legal

## 1. Renomeação de Módulos

| Antigo | Novo | Estrutura Futura |
|--------|------|-----------------|
| RIASEC | Mapa de Interesses Profissionais | VocaInterest™ |
| DISC | Estilos de Trabalho | VocaStyle™ |
| TalentView 3D | Perfil Profissional 360 | VocaSkills™ |
| N/A | N/A | VocaCareer™ (futuro) |

## 2. Substituição de Palavras-Chave

### Remover:
- Diagnóstico
- Teste Psicológico
- Avaliação Psicológica
- Perfil Psicológico
- Aptidão Psicológica
- "Você é..."
- "Seu perfil é..."
- "Você nasceu para..."

### Substituir por:
- Relatório
- Perfil
- Mapeamento
- Tendências
- Interesses
- Estilo de Trabalho
- Desenvolvimento Profissional
- "Suas respostas indicam tendência para..."
- "Seu perfil predominante demonstrou afinidade com..."
- "Você apresentou maior compatibilidade com..."

## 3. Disclaimer Obrigatório

```
Este relatório possui finalidade exclusivamente educativa e de desenvolvimento profissional.

Os resultados representam tendências identificadas a partir das respostas fornecidas pelo participante.

Este relatório não constitui avaliação psicológica, diagnóstico, laudo ou parecer profissional.
```

## 4. Páginas Jurídicas a Criar

- [ ] Termos de Uso
- [ ] Política de Privacidade
- [ ] Política LGPD
- [ ] Consentimento para Tratamento de Dados
- [ ] Política de Cookies

## 5. Arquivos a Atualizar

### Frontend
- [ ] client/src/lib/riasecData.ts → client/src/lib/vocaInterestData.ts
- [ ] client/src/lib/discData.ts → client/src/lib/vocaStyleData.ts
- [ ] client/src/lib/talentviewData.ts → client/src/lib/vocaSkillsData.ts
- [ ] client/src/components/VocationalTest.tsx
- [ ] client/src/components/TestSelection.tsx
- [ ] client/src/components/EnterpriseTestSelection.tsx
- [ ] client/src/pages/CandidateResults.tsx
- [ ] client/src/pages/Home.tsx
- [ ] client/src/pages/AdminDashboard.tsx
- [ ] client/src/App.tsx

### Backend
- [ ] server/routers.ts
- [ ] server/db.ts
- [ ] drizzle/schema.ts (comentários)

## 6. Estrutura de Nomenclatura para Módulos Futuros

```
VocaTest® Platform
├── VocaInterest™ (Mapa de Interesses Profissionais)
├── VocaStyle™ (Estilos de Trabalho)
├── VocaSkills™ (Perfil Profissional 360)
└── VocaCareer™ (Desenvolvimento de Carreira - futuro)
```

## 7. Checklist de Refatoração

- [ ] Fase 1: Renomear módulos
- [ ] Fase 2: Alterar linguagem
- [ ] Fase 3: Adicionar disclaimers
- [ ] Fase 4: Criar páginas jurídicas
- [ ] Fase 5: Revisar interface
- [ ] Fase 6: Preparar estrutura futura
- [ ] Fase 7: Testar e gerar relatório

## 8. Riscos Jurídicos Identificados

- [ ] Linguagem que sugere avaliação psicológica
- [ ] Falta de disclaimers
- [ ] Ausência de páginas jurídicas
- [ ] Linguagem absoluta em resultados
- [ ] Falta de consentimento LGPD

## 9. Preservação de Código

✅ Algoritmos - SEM ALTERAÇÃO
✅ Pontuação - SEM ALTERAÇÃO
✅ Banco de dados - SEM ALTERAÇÃO
✅ Autenticação - SEM ALTERAÇÃO
✅ Painéis - SEM ALTERAÇÃO
✅ Cadastros - SEM ALTERAÇÃO
✅ Dashboard - SEM ALTERAÇÃO
✅ Rotas - SEM ALTERAÇÃO
✅ APIs - SEM ALTERAÇÃO
✅ Design - SEM ALTERAÇÃO
✅ Cores - SEM ALTERAÇÃO
✅ Ícones - SEM ALTERAÇÃO
✅ Componentes - SEM ALTERAÇÃO
✅ Responsividade - SEM ALTERAÇÃO
✅ Animações - SEM ALTERAÇÃO

Apenas: NOMENCLATURAS E TEXTOS
