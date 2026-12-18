# Rolê

Um app para combinar saídas com os amigos: cada um vota na melhor data, o grupo decide o lugar e todo mundo vê quem vai levar o quê. Por trás dele tem um design system próprio, feito do zero em Vue 3, com Storybook.

- **App:** https://role-design-system.netlify.app
- **Storybook:** https://role-design-system.netlify.app/storybook/
- **Código:** https://github.com/juniorfs02/role-design-system

![Tela inicial do Rolê no tema claro](docs/prints/inicio-claro.png)

## Por que esse projeto

Eu queria um projeto de portfólio que mostrasse duas coisas ao mesmo tempo: que eu sei montar componentes reutilizáveis e acessíveis, e que eu sei usar esses componentes num app de verdade. Então a regra foi: nada de biblioteca de componentes (Vuetify, PrimeVue...) e nada de Tailwind. Todo botão, campo, modal e notificação do app vem do design system, e o design system só usa CSS com variáveis.

O tema do app é algo que todo grupo de amigos já passou: o rolê que nunca sai porque ninguém decide a data.

## O que dá para fazer

- Ver os rolês separados em **Próximos**, **Em votação** e **Já rolaram**
- **Criar um rolê** com título, descrição, de 2 a 5 opções de data e, se quiser, opções de lugar
- Na página do rolê:
  - **Detalhes:** descrição e quem vai
  - **Votação:** votar nas datas e nos lugares e escolher a opção final
  - **Quem leva o quê:** lista de itens com o responsável de cada um
- **Convidar** a galera por um link (fictício) ou adicionando os nomes
- **Excluir** um rolê, com confirmação
- Trocar entre **tema claro e escuro**

Não tem back-end nem cadastro. Tudo fica salvo no `localStorage` do navegador e o app já começa com alguns rolês de exemplo. No rodapé da tela inicial tem o botão **Restaurar dados de exemplo**, para quem quiser voltar ao começo.

| Votação                                                              | Formulário com validação                                                           |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ![Aba de votação com barras de votos](docs/prints/votacao-claro.png) | ![Formulário de criar rolê mostrando erros](docs/prints/criar-validacao-claro.png) |

| Tema escuro                                                   | Modal de convite                                                    |
| ------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![Tela inicial no tema escuro](docs/prints/inicio-escuro.png) | ![Modal de convidar no tema escuro](docs/prints/convite-escuro.png) |

<img src="docs/prints/mobile-inicio-claro.png" alt="Tela inicial no celular" width="280">

## Identidade visual

Eu não queria o visual de sempre (gradiente roxo, cantos bem redondos, sombra desfocada). A referência foi **cartaz lambe-lambe**, aqueles de show colados em poste: amarelo forte, preto, um rosa de destaque, bordas grossas e sombra "dura", deslocada e sem desfoque.

- **Cores:** amarelo `#ffd400` como cor principal (sempre com texto preto em cima), preto `#0f0f0f` para texto e bordas, rosa `#ff3d7f` para destaques e um fundo cinza bem claro, quase papel.
- **Fontes:** [Alfa Slab One](https://fonts.google.com/specimen/Alfa+Slab+One) nos títulos, porque é pesada e tem cara de cartaz, e [Ubuntu Sans](https://fonts.google.com/specimen/Ubuntu+Sans) no texto, porque é fácil de ler em tamanho pequeno. As duas são instaladas pelo Fontsource, sem depender do Google Fonts.
- **Formas:** bordas de 2px, cantos de no máximo 8px, sombras do tipo `4px 4px 0`. Ao clicar, o botão "afunda" (anda 2px e perde a sombra).
- **Carimbo de data:** cada card mostra a data como um carimbo amarelo. Enquanto a data está em votação, o carimbo fica tracejado e com "?".

## Design system

### Arquitetura dos tokens

Os tokens são variáveis CSS em `src/design-system/tokens`, organizados em duas camadas:

**1. Paleta** (`colors.css`): as cores "cruas", com nome de cor e número.

```css
--palette-yellow-400: #ffd400;
--palette-gray-950: #0f0f0f;
```

**2. Tokens de tema** (`themes.css`): dizem **para que** a cor serve. Os componentes só usam essa camada.

```css
:root {
  --color-primary: var(--palette-yellow-400);
  --color-on-primary: var(--palette-gray-950);
  --color-text: var(--palette-gray-950);
}

[data-theme='dark'] {
  --color-text: var(--palette-gray-50);
  /* ...só o que muda no escuro */
}
```

Assim o tema escuro é só um bloco que troca os valores, e nenhum componente precisa saber em qual tema está. Um botão primário, por exemplo, só faz `background: var(--color-primary); color: var(--color-on-primary)`.

Os outros arquivos seguem a mesma ideia:

| Arquivo          | O que tem                                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `typography.css` | famílias, tamanhos (`xs` a `5xl`), pesos e alturas de linha                                |
| `layout.css`     | espaçamentos (escala de 4px), alturas de controles, bordas, raios, sombras, z-index        |
| `motion.css`     | durações e curvas de animação; com `prefers-reduced-motion`, todas as durações viram `0ms` |

O tema começa pelo que a pessoa escolheu antes (salvo no `localStorage`). Se não tiver nada salvo, segue o `prefers-color-scheme` do sistema.

A página **Fundamentos/Tokens** do Storybook mostra todos os tokens.

![Página de tokens no Storybook](docs/prints/storybook-tokens.png)

### Componentes

| Grupo        | Componentes                                                                                                                       |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Formulário   | Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch (e o FormField, que dá label, dica, erro e contador para os campos) |
| Exibição     | Badge, Tag, Card, Tabs, Tooltip                                                                                                   |
| Sobreposição | Modal, ConfirmModal, Toast                                                                                                        |

Todo componente tem props tipadas, uma story com todos os estados e teste unitário. Todos têm estado de hover, `:focus-visible`, ativo e desabilitado, e respeitam o `prefers-reduced-motion`. Nenhuma cor ou medida fica "solta" no CSS: tudo vem dos tokens.

![Button com todos os estados no Storybook](docs/prints/storybook-button.png)

## Acessibilidade

Acessibilidade entrou desde o primeiro componente, não no final. As principais decisões:

- **Contraste AA testado.** O arquivo `tokens/contrast.test.ts` calcula o contraste dos pares de cor mais usados (texto no fundo, texto no amarelo, mensagens de erro...) nos dois temas. Se alguém mudar uma cor e quebrar o contraste, o teste falha.
- **Elementos nativos sempre que possível.** Checkbox, radio e switch são `<input>` de verdade com `appearance: none`. O Select é um `<select>` nativo estilizado. O Switch é um checkbox com `role="switch"`.
- **Campos ligados às mensagens.** O label usa `for`, e a dica, o erro e o contador entram no `aria-describedby`. Campo com erro recebe `aria-invalid`. O formulário de criar rolê leva o foco para o primeiro campo com erro.
- **Modal com `<dialog>` nativo.** O `showModal()` já prende o foco dentro do modal e deixa o resto da página inerte. Além disso, o Esc fecha, clicar fora fecha, o foco volta para o botão que abriu e a página de trás não rola. No ConfirmModal o foco começa no "Cancelar", que é a opção segura.
- **Tabs seguindo o padrão da WAI-ARIA.** `role="tablist"`, `tab` e `tabpanel`, setas para trocar de aba, Home e End, e só a aba ativa entra no Tab.
- **Toasts anunciados pelo leitor de tela.** Erros entram numa região `aria-live="assertive"` e o resto numa `polite`. As duas regiões existem desde o carregamento da página (se forem criadas na hora, o leitor não anuncia). O tempo do toast pausa quando o mouse ou o foco está em cima.
- **Tooltip** abre no hover e no foco, fecha com Esc e é ligado ao elemento por `aria-describedby`.
- **Navegação.** Tem um link "Pular para o conteúdo", e ao trocar de página o foco vai para o título novo, para quem usa teclado ou leitor de tela não ficar perdido.
- **Botões só com ícone** sempre têm `aria-label`, e os ícones decorativos têm `aria-hidden`.

Para conferir, rodei o axe em todas as stories e em todas as telas do app, nos dois temas, sem nenhuma violação. O Storybook também roda o addon de acessibilidade em cada story.

## Decisões do app

- **Sem login, o usuário é o "Você".** Os votos e o "eu levo" são dele. Ele não pode ser removido do rolê.
- **Quem sai do rolê perde os votos** e os itens que tinha assumido voltam para "Ninguém ainda".
- **Datas dos exemplos relativas a hoje.** Os dados de exemplo são calculados a partir da data atual, então a demo nunca fica com todos os rolês "no passado".
- **Datas guardadas como texto `AAAA-MM-DD`.** Assim não tem problema de fuso horário mudando o dia, e dá para comparar datas como texto.
- **Pinia + `watch`.** A store salva no `localStorage` sempre que algo muda. Se o JSON salvo estiver corrompido, o app volta para os dados de exemplo em vez de quebrar.
- **Páginas carregadas sob demanda**, menos a inicial, que vem junto com o bundle principal porque é a primeira que aparece.

## Lighthouse

Medido no build de produção (`vite preview`), com o Lighthouse 13:

| Tela       | Mobile (Perf / Acess. / Boas práticas / SEO) | Desktop               |
| ---------- | -------------------------------------------- | --------------------- |
| Início     | 100 / 100 / 100 / 100                        | 100 / 100 / 100 / 100 |
| Criar rolê | 99 / 100 / 100 / 100                         | 100 / 100 / 100 / 100 |
| Detalhes   | 99 / 100 / 100 / 100                         | 100 / 100 / 100 / 100 |
| Página 404 | 99 / 100 / 100 / 100                         | 100 / 100 / 100 / 100 |

No mobile, o LCP ficou entre 0,8 s e 2,0 s, o TBT abaixo de 100 ms e o CLS perto de zero. O que mais ajudou:

- Fontes instaladas no projeto (sem requisição para o Google Fonts) e com `font-display: swap`. O navegador só baixa o arquivo do alfabeto latino.
- Tela inicial no bundle principal: tirou uma requisição da frente e o LCP da Início caiu de 2,0 s para 0,8 s no mobile.
- Nenhuma biblioteca de componentes. O JS principal tem cerca de 54 kB com gzip (Vue, Vue Router e Pinia incluídos).

## Tecnologias

- Vue 3 (`<script setup>`) + TypeScript (strict) + Vite
- Vue Router e Pinia
- Storybook (addons de docs, acessibilidade e temas)
- Vitest + Testing Library
- ESLint + Prettier
- Ícones do Lucide
- Netlify (app em `/` e Storybook em `/storybook`)

## Como rodar

Precisa do Node 22.12 ou mais novo (o deploy usa o Node 24).

```bash
npm install
npm run dev        # app em http://localhost:5173
npm run storybook  # Storybook em http://localhost:6006
```

### Scripts

| Script                    | O que faz                                            |
| ------------------------- | ---------------------------------------------------- |
| `npm run dev`             | sobe o app em modo de desenvolvimento                |
| `npm run build`           | checa os tipos e gera o build de produção em `dist/` |
| `npm run preview`         | serve o build de produção localmente                 |
| `npm run typecheck`       | checa os tipos com o `vue-tsc`                       |
| `npm test`                | roda os testes em modo watch                         |
| `npm run test:run`        | roda os testes uma vez                               |
| `npm run lint`            | roda o ESLint e corrige o que dá                     |
| `npm run lint:check`      | roda o ESLint sem alterar nada                       |
| `npm run format`          | formata o código com o Prettier                      |
| `npm run storybook`       | sobe o Storybook                                     |
| `npm run build-storybook` | gera o Storybook estático                            |

### Deploy

O `netlify.toml` já está pronto. O build gera o app em `dist/` e o Storybook em `dist/storybook`, e tem um redirect para as rotas do Vue Router funcionarem ao recarregar a página.

## Estrutura

```
src/
├── design-system/
│   ├── tokens/        # paleta, temas, tipografia, layout, animação + teste de contraste
│   ├── components/    # cada componente com .vue, .test.ts e .stories.ts
│   ├── base.css       # reset e estilos base (foco, links, títulos)
│   ├── theme.ts       # tema claro/escuro salvo no localStorage
│   └── index.ts       # exporta tudo que o app usa
└── app/
    ├── pages/         # Início, Criar rolê, Detalhes, 404
    ├── components/    # componentes só do app (card do rolê, votação, itens, convite)
    ├── stores/        # store dos rolês (Pinia)
    ├── data/          # dados de exemplo
    ├── utils/         # datas, status e validação (com testes)
    └── router/
```

## O que eu faria depois

- Um back-end de verdade para o convite funcionar e cada pessoa votar do próprio celular
- Desfazer a escolha da data (hoje dá para trocar, mas não voltar para "em votação")
- Testes de ponta a ponta (Playwright) cobrindo o fluxo de criar e votar
