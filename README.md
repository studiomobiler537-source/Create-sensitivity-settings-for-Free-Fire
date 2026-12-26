# Create Sensitivity Settings for Free Fire

## Interface atual
- Tela de abertura vermelha com o nome do site por 3 segundos.
- Perfil local com nome aleatório não editável.
- Menu lateral com histórico e criação de conversas.
- Botão + para conferir ou selecionar o dispositivo.
- Tentativa limitada de detectar o modelo por pistas do navegador.
- Ditado em português com reconhecimento de voz do navegador, quando suportado.
- Interface preta/vermelha com botões arredondados estilo cartoon.

## Arquivos
- `index.html`: estrutura da interface.
- `styles.css`: tema e responsividade.
- `app.js`: histórico local, perfil, seleção de aparelho e ditado.

## Limitações
Este é um protótipo de interface. **Ainda não pesquisa a internet, não consulta avaliações reais, não usa IA externa e não gera sensibilidades validadas por aparelho.** Não apresenta valores aleatórios como resultados pesquisados.

O navegador normalmente não revela o modelo exato por privacidade. A detecção usa pistas do user-agent e pode falhar; a pessoa deve confirmar o modelo. A lista de aparelhos é uma seleção inicial de exemplos, não um catálogo completo.

O ditado depende do suporte do navegador e da permissão do microfone. O texto deve ser revisado antes de enviar.

## Próxima etapa: pesquisa real
Será necessário um backend seguro para pesquisar fontes, registrar URL e data, comparar relatos, conectar uma IA sem expor chaves no JavaScript público e ajustar recomendações com base no feedback. DPI só deve ser sugerido com evidência confiável. O site não altera configurações do Android nem do Free Fire.

Projeto independente, não afiliado à Garena.