# Prompt — aplicar a identidade visual do Endy no endy-front

> Como usar: copie a pasta `endy-marca` para a raiz do repositório `endy-front`, abra o Claude Code nele e cole tudo abaixo da linha.

---

Quero aplicar a nova identidade visual do **Endy — agenda digital para creches** neste projeto (Next.js 16, React 19, TypeScript). Os arquivos de marca estão na pasta `endy-marca/` na raiz do repositório.

## Regra principal
Mude só a aparência. Não altere regras de negócio, chamadas à API (endy-back), rotas, autenticação, permissões por perfil nem nomes de campos. Se algo visual depender de mudar lógica, pare e me pergunte.

## 1. Arquivos de marca
- Copie `endy-marca/logo/*` para `public/brand/`.
- Use `endy-logo.svg` no login e no topo do menu lateral (versão `endy-logo-negativo.svg` se o menu for roxo).
- Use `endy-simbolo.svg` onde só cabe o ícone (menu recolhido, celular).
- Favicon e ícones: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `endy-icone-app-512.png` (configure em `app/layout.tsx` via `metadata.icons` e um `manifest` com `theme_color: #5B34D1` e `background_color: #FFF8EE`).
- O logo é desenho (não depende de fonte). Nunca recrie o logo com texto.

## 2. Cores e tokens
- Verifique se o projeto usa Tailwind e qual versão.
  - Tailwind v4: cole `endy-marca/sistema/endy-tailwind-theme.css` no `globals.css`, logo após `@import "tailwindcss";`.
  - Tailwind v3: traduza os mesmos valores para `theme.extend` no `tailwind.config`.
  - Sem Tailwind: importe `endy-marca/sistema/endy-tokens.css` no `globals.css` e use as variáveis `--color-*`.
- Troque todas as cores soltas (hex, `blue-500`, `gray-*` etc.) pelos tokens de papel: `bg`, `surface`, `border`, `text`, `text-muted`, `primary`, `primary-soft`, `accent`, `accent-soft`.
- Regras de contraste:
  - Texto branco só em cima do roxo (`primary`). Nunca texto branco em cima do laranja ou do turquesa.
  - Laranja (`#FFB23F`) é para fundos, ícones e destaques. Quando precisar de texto laranja, use `laranja-700`.
  - Texto secundário: `text-muted` (#6B6580), nunca cinza mais claro que isso.

## 3. Tipografia
Carregue com `next/font/google` em `app/layout.tsx`:
- **Fredoka** (pesos 500 e 600) → variável `--font-fredoka` → títulos de página, números grandes do dashboard e nomes de seção.
- **Poppins** (pesos 400, 500 e 600) → variável `--font-poppins` → todo o resto da interface.
Tamanho mínimo de texto: 14px na interface e 16px em campos de formulário (evita zoom no iPhone).

## 4. Forma e componentes
- Fundo da aplicação: creme (`bg`). Conteúdo em cards brancos (`surface`) com `rounded-lg` (16px), borda `border` de 1px e `shadow-card`. Nada de gradientes.
- Botões:
  - Primário: roxo com texto branco, `rounded-md`, altura mínima de 44px.
  - Secundário: fundo `primary-soft` com texto roxo.
  - Destrutivo: `vermelho-700`.
- Campos: fundo branco, borda `border`, foco com anel roxo claro (`roxo-300`), label sempre visível acima do campo.
- Chips de status da chamada (use em presença, chamada e histórico):
  - Presente: fundo `turquesa-100` e texto `turquesa-700`.
  - Ausente: fundo `vermelho-100` e texto `vermelho-700`.
  - Justificado: fundo `laranja-100` e texto `laranja-700`.
  - Formato pílula (`rounded-full`), sempre com o texto escrito, nunca só a cor.
- Ícones: lucide-react (ou o que o projeto já usa), traço 2px, cantos arredondados. Sem emoji na interface. Exceção: o humor da criança no diário pode usar carinhas, porque faz parte do produto.
- Avatares de alunos: círculo com as iniciais em fundo `roxo-100` e texto roxo quando não houver foto.

## 5. Layout por perfil
**Admin e Professor (mais usados no computador):**
- Menu lateral fixo à esquerda (240px) em branco, com o logo no topo. O item ativo tem fundo `primary-soft`, texto roxo e uma barrinha laranja de 4px à esquerda (lembra as argolas do E).
- No celular, o menu vira gaveta (botão no topo) ou barra inferior.
- Conteúdo com largura máxima de 1200px, título da página em Fredoka 32px e ação principal no canto direito do título.
- Dashboard:
  1. Linha de 4 cards de número (turmas, alunos, professores, responsáveis), com o número em Fredoka 36px e o ícone num quadrado `primary-soft`.
  2. Card de alerta "Turmas sem registro hoje" em `accent-soft`, com lista e link para cada turma.
  3. Dois cards lado a lado: aniversariantes do mês e professores inativos.
  4. Gráfico de alunos por turma em barras roxas (sem pizza colorida).
  5. Últimas publicações.
- Tabelas: cabeçalho em `text-muted` 12px maiúsculo, linhas com 56px de altura, zebra sutil em `roxo-50`. Em telas estreitas, viram lista de cards.

**Responsável (quase sempre no celular, pensar mobile primeiro):**
- Navegação por barra inferior com 4 itens: Feed, Diário, Presença e Cardápio.
- Topo com seletor do filho (avatar e nome) quando houver mais de um.
- Diário do dia como uma sequência de cards com ícone: humor, refeições (café, almoço e lanche, com indicador de quanto comeu), sono, trocas de fralda, atividades e "O que levar amanhã" (destacado em `accent-soft`).
- Feed: cards de publicação com autor, turma ou escola, data relativa e imagem ocupando a largura toda.

## 6. Como trabalhar
1. Antes de mexer, liste as telas e os componentes existentes e me mostre o plano (quais arquivos vai alterar).
2. Comece pelos tokens, fontes, logo e layout base (menu e casca). Depois aplique tela por tela: login, dashboard, turmas, alunos, chamada, diário, feed, presença e cardápio.
3. Crie componentes reutilizáveis (Button, Card, StatCard, StatusChip, PageHeader, EmptyState) em vez de repetir classes.
4. Estados vazios com texto amigável. Exemplo: "Nenhum registro hoje ainda. Que tal começar pela chamada?"
5. Garanta foco visível no teclado, `alt` nas imagens, `aria-label` em botões só de ícone e contraste AA.
6. Rode `npm run build` e o lint no final, e corrija os erros.
7. Faça commits pequenos por etapa.
