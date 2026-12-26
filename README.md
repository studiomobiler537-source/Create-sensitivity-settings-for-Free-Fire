# Create Sensitivity Settings for Free Fire

Site responsivo para ajudar jogadores a organizar testes de sensibilidade a partir do dispositivo informado e do estilo de jogo desejado.

## Estrutura

- `index.html` — estrutura da página e interface do chat.
- `styles.css` — tema preto/vermelho, componentes Cartoon e layout responsivo.
- `app.js` — fluxo inicial da conversa, apresentação das configurações e ajustes graduais baseados no relato do jogador.

## Como executar

Abra `index.html` no navegador ou publique o repositório com GitHub Pages.

## Estado atual e limitações

Esta é a primeira versão funcional de interface/protótipo. Ela ainda não faz pesquisa real na internet, não identifica automaticamente o modelo do aparelho pelo navegador e não usa um modelo de IA conectado. Os valores iniciais são ilustrativos e o ajuste de feedback usa regras simples no navegador.

Para implementar pesquisa confiável e IA real, será necessário adicionar um backend seguro que consulte fontes externas, registre a origem/data das configurações e conecte um provedor de IA sem expor chaves secretas no JavaScript público. O navegador pode fornecer apenas alguns dados do dispositivo; o modelo exato deve ser confirmado pelo usuário ou por um aplicativo nativo.

DPI só deve ser recomendado quando houver informação confiável e compatível com o dispositivo. O site não altera configurações do Android nem do Free Fire automaticamente.

## Aviso

Projeto independente, não afiliado à Garena. Free Fire é uma marca de seus respectivos proprietários.