# Criação de um site interativo de apresentação — Pokédex

Atue como um desenvolvedor Front-end especializado em HTML, CSS e JavaScript, designer UX/UI, diretor de arte e especialista em apresentações digitais interativas.

Desenvolva um site de apresentação acadêmica para um projeto de Pokédex do primeiro ano de Ciência da Computação, utilizando como referência visual e estrutural o PDF que será enviado.

O objetivo é transformar os slides em um site totalmente funcional, interativo, animado, responsivo e editável, mantendo a identidade visual da apresentação original.

## 1. Identidade visual

Analise o PDF enviado e reproduza sua estética com a maior fidelidade possível.

O site deverá possuir:

- Estética inspirada no universo Pokémon.
- Visual retrô inspirado nos jogos clássicos da Nintendo.
- Elementos gráficos em estilo pixel art.
- Fontes com aparência de jogos antigos, como Pixelify Sans.
- Fonte Nunito para os textos explicativos.
- Fundos coloridos e diferentes para cada assunto.
- Elementos quadriculados nas laterais e na parte superior.
- Botões retrô com bordas escuras e sombras.
- Pokémon animados com aparência 3D.
- Grama decorativa na parte inferior da capa.
- Transições suaves entre as páginas.
- Visual criativo, organizado e profissional.
- Aparência de um projeto acadêmico personalizado, evitando modelos genéricos com aparência de conteúdo produzido por IA.

Utilize preferencialmente as seguintes cores, ajustando-as conforme o PDF:

- Laranja: #FF914D.
- Vermelho: #FF5757.
- Azul: #AEDBF7.
- Verde: #83D64D.
- Roxo: #B99AF0.
- Creme: #FFF1E7.
- Preto: #222222.

## 2. Tela inteira

O site deverá ocupar completamente a tela do navegador.

Requisitos:

- Utilizar 100% da largura e da altura disponível.
- Não apresentar bordas pretas ao redor dos slides.
- Não limitar a apresentação a um pequeno quadrado centralizado.
- Adaptar os elementos automaticamente ao tamanho da tela.
- Possuir um botão para ativar e desativar o modo tela cheia.
- Permitir uma apresentação em computadores, notebooks, projetores, tablets e celulares.
- Evitar barras de rolagem desnecessárias.
- Permitir rolagem interna quando um conteúdo extenso não couber na tela.

## 3. Estrutura da apresentação

A apresentação deverá possuir dez páginas, seguindo a ordem e os assuntos do PDF original.

### Slide 1 — Capa

- Fundo laranja.
- Título centralizado: Pokédex.
- Botão Start funcional.
- Pikachu animado com aparência 3D no canto direito.
- Grama decorativa na parte inferior.
- Elementos quadriculados na lateral esquerda.
- Ao clicar em Start, avançar para a página de tópicos.

### Slide 2 — Tópicos

Criar quatro cartões interativos, cada um direcionando para sua respectiva seção.

Cartão 1:
- Público & Problema.
- Fundo vermelho.
- Charmander animado.

Cartão 2:
- Demonstração & Fluxo.
- Fundo azul.
- Squirtle animado.

Cartão 3:
- Trecho Desafiador.
- Fundo verde.
- Bulbasaur animado.

Cartão 4:
- Diário de IA.
- Fundo roxo.
- Gengar animado.

Os cartões deverão apresentar efeitos suaves ao passar o mouse, incluindo elevação, sombra e destaque visual.

### Slide 3 — Público e problema

- Fundo vermelho.
- Elementos quadriculados na parte superior.
- Título: Para quem foi desenvolvido?
- Explicação sobre o público-alvo do projeto.
- Título: Qual problema é solucionado?
- Explicação sobre a finalidade da Pokédex.
- Charizard animado no canto direito, sem sobrepor os textos.

### Slide 4 — Consumindo API Pokémon

- Fundo azul.
- Título: Consumindo API - Pokémon.
- Exibir o trecho de código JavaScript da função executarPesquisa().
- Apresentar uma explicação sobre a normalização dos termos pesquisados, tradução dos tipos, registro da última pesquisa e mensagem de carregamento.

### Slide 5 — Consumindo API Pokémon

- Fundo azul.
- Exibir o trecho da função obterListaNomes().
- Explicar o funcionamento do fetch().
- Explicar a conversão dos dados com response.json().
- Demonstrar como a lista de Pokémon é armazenada para facilitar pesquisas posteriores.

### Slide 6 — Consumindo API Pokémon

- Fundo azul.
- Exibir o trecho da função obterDetalhes().
- Explicar como são obtidas as informações dos Pokémon.
- Apresentar número, nome, tipos e imagem.
- Explicar o tratamento de erros durante a requisição.

### Slide 7 — Trecho desafiador

- Fundo verde.
- Título: Trecho Desafiador - Pokémon Adicionados.
- Exibir o código responsável pelo formulário de cadastro.
- Explicar addEventListener().
- Explicar preventDefault().
- Explicar querySelector().
- Demonstrar a utilização de trim(), Number() e filter().
- Explicar como os dados preenchidos pelo usuário são recebidos.

### Slide 8 — Trecho desafiador

- Fundo verde.
- Exibir o código responsável pelo cadastro e edição dos Pokémon.
- Explicar o funcionamento de findIndex().
- Explicar o uso de push() e pop().
- Demonstrar a utilização de condicionais.
- Explicar o armazenamento no localStorage.
- Explicar como o álbum é atualizado após as alterações.

### Slide 9 — Diário de IA

- Fundo roxo.
- Elementos quadriculados nas laterais.
- Título: Diário de IA.
- Logo do GitHub.
- Gengar animado.
- Botão funcional para acessar o repositório do projeto.

Repositório:

https://github.com/leonardombarbozaDev/Pokedex

O botão deverá abrir o GitHub em uma nova aba.

### Slide 10 — Agradecimento

- Fundo laranja.
- Título: Obrigado pela atenção.
- Botão Ok funcional para retornar à capa.
- Pikachu animado no canto direito.
- Eevee animado no canto esquerdo.
- Elementos quadriculados decorativos.
- Nome dos integrantes na parte inferior.

Integrantes:

- Ana Schucheman.
- André Justino.
- Leonardo Barboza.
- Mariana Mendes.
- Naihara Neves.

## 4. Pokémon animados com aparência 3D

Não utilize apenas imagens estáticas ou imagens que ficam subindo e descendo por meio de animações CSS.

Utilize GIFs animados com aparência tridimensional, nos quais os Pokémon apresentam movimentos naturais, como movimentação da cabeça, braços, corpo, orelhas e cauda, conforme a animação disponível.

As imagens deverão:

- Possuir fundo transparente.
- Apresentar movimentos contínuos.
- Ser carregadas automaticamente pela internet.
- Ser identificadas pelo ID de cada Pokémon.
- Não precisar ser baixadas manualmente.
- Não exigir uma pasta local de imagens.
- Manter suas proporções originais.
- Possuir tamanhos adequados para cada slide.
- Não sobrepor títulos, textos ou botões.

Utilize os seguintes IDs:

| Pokémon | ID |
|---|---:|
| Bulbasaur | 1 |
| Ivysaur | 2 |
| Venusaur | 3 |
| Charmander | 4 |
| Charmeleon | 5 |
| Charizard | 6 |
| Squirtle | 7 |
| Wartortle | 8 |
| Blastoise | 9 |
| Pikachu | 25 |
| Raichu | 26 |
| Jigglypuff | 39 |
| Meowth | 52 |
| Psyduck | 54 |
| Gengar | 94 |
| Gyarados | 130 |
| Eevee | 133 |
| Snorlax | 143 |
| Dragonite | 149 |
| Mewtwo | 150 |
| Mew | 151 |
| Lucario | 448 |
| Greninja | 658 |

Utilize o atributo data-id no HTML para identificar os Pokémon.

Exemplo:

`<img class="pokemon pikachu" data-id="25" alt="Pikachu">`

O JavaScript deverá identificar o ID, descobrir o nome correspondente e carregar automaticamente a imagem animada.

Utilize como fonte de GIFs:

https://play.pokemonshowdown.com/sprites/ani/

Exemplo:

https://play.pokemonshowdown.com/sprites/ani/pikachu.gif

Caso o GIF não esteja disponível, utilize automaticamente uma imagem estática hospedada no GitHub da PokéAPI:

https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/

Exemplo:

https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png

Caso o ID não esteja cadastrado no JavaScript, utilize a PokéAPI para descobrir o nome do Pokémon automaticamente.

Verifique a disponibilidade dos endereços utilizados e implemente tratamento de erros.

Os GIFs devem possuir aparência 3D, mas não é necessário utilizar modelos tridimensionais manipuláveis em 360 graus.

## 5. Interatividade e navegação

A apresentação deverá funcionar como uma apresentação de slides interativa.

Implemente:

- Botão Start.
- Botão Ok.
- Botão Próximo.
- Botão Anterior.
- Botão Início.
- Botão Tela cheia.
- Botão Editar textos.
- Botão Salvar textos.
- Botão Restaurar.
- Menu de controles representado pelo símbolo ☰.
- Contador indicando o slide atual e o total de slides.

O menu de controles deverá ficar escondido inicialmente, evitando poluição visual durante a apresentação.

Ao clicar no símbolo ☰, os controles deverão aparecer.

Também permita a navegação pelo teclado:

- Seta direita: próximo slide.
- Seta esquerda: slide anterior.
- Home: primeiro slide.
- End: último slide.
- Escape: fechar o menu de controles.

Os atalhos de teclado não deverão interferir na digitação durante a edição dos textos.

## 6. Edição diretamente pelo site

O usuário deverá conseguir modificar os conteúdos sem precisar alterar o código-fonte sempre que desejar fazer uma pequena mudança.

Implemente um modo de edição utilizando contentEditable.

Permita editar:

- Títulos.
- Subtítulos.
- Textos explicativos.
- Trechos de códigos apresentados.
- Nome dos integrantes.

Ao clicar em Editar textos, os elementos editáveis deverão apresentar uma borda indicando que podem ser modificados.

Ao clicar em Salvar textos, as alterações deverão ser armazenadas automaticamente no navegador.

Utilize:

- localStorage.
- JSON.stringify().
- JSON.parse().

As alterações deverão permanecer salvas mesmo após atualizar ou fechar a página, considerando o mesmo navegador e endereço do site.

O botão Restaurar deverá recuperar os conteúdos originais após a confirmação do usuário.

## 7. Apresentação dos códigos

Os códigos exibidos nos slides deverão ser apresentados como em um editor de programação.

Utilize:

- Fundo escuro.
- Fonte Consolas ou outra fonte monoespaçada.
- Destaque de sintaxe.
- Espaçamento adequado.
- Indentação organizada.
- Bordas discretas.
- Contraste suficiente para leitura.
- Rolagem interna quando necessário.

Os códigos apresentados nos slides deverão ser demonstrativos e editáveis, sem serem executados automaticamente.

Preserve os trechos originais do projeto e não invente funções que não estejam presentes nos materiais fornecidos.

## 8. Responsividade

O site deverá funcionar corretamente em diferentes dispositivos.

Em computadores:

- Utilizar toda a tela.
- Apresentar os quatro cartões de tópicos lado a lado.
- Manter os Pokémon em tamanhos maiores.
- Garantir boa leitura dos textos e códigos.

Em celulares:

- Organizar os cartões em duas colunas.
- Redimensionar automaticamente os Pokémon.
- Ajustar o tamanho das fontes.
- Adaptar os botões.
- Evitar sobreposição de elementos.
- Evitar rolagem horizontal desnecessária.
- Permitir navegação por toque.

Utilize media queries, Flexbox, CSS Grid, clamp(), vw, vh e dvh quando necessário.

## 9. Animações e efeitos visuais

Adicione animações suaves e naturais, sem exageros.

Implemente:

- Transição de aparecimento entre slides.
- Efeitos ao passar o mouse nos botões.
- Elevação dos cartões.
- Sombras suaves nos Pokémon.
- Destaques visuais nos elementos interativos.
- Animações naturais dos GIFs.
- Efeitos de clique nos botões.

Respeite a configuração prefers-reduced-motion do dispositivo, utilizando imagens estáticas quando o usuário preferir reduzir movimentos.

Evite animações excessivas que possam atrapalhar a apresentação acadêmica.

## 10. Organização dos arquivos

O projeto deverá ser desenvolvido utilizando apenas três arquivos principais:

- index.html.
- style.css.
- app.js.

O HTML deverá conter toda a estrutura e os conteúdos.

O CSS deverá conter toda a identidade visual, posicionamento, responsividade e efeitos.

O JavaScript deverá conter toda a lógica de navegação, edição, armazenamento, carregamento de imagens e interatividade.

Não utilize React, Angular, Vue, Bootstrap ou frameworks que exijam instalação.

Utilize HTML5, CSS3 e JavaScript puro.

Não utilize banco de dados externo.

Mantenha os códigos organizados, indentados, com nomes de variáveis compreensíveis e preferencialmente em português.

Não coloque comentários desnecessários dentro dos códigos.

## 11. Publicação no GitHub Pages

O site deverá estar preparado para publicação no GitHub Pages.

Garanta:

- Utilização de caminhos relativos entre os arquivos.
- Carregamento de recursos externos por HTTPS.
- Compatibilidade com hospedagem estática.
- Ausência de dependências de servidores locais.
- Ausência de caminhos específicos do computador do desenvolvedor.
- Funcionamento sem instalação de bibliotecas.
- Carregamento automático das imagens externas.

Explique também como publicar os três arquivos no GitHub e disponibilizar o site por meio do GitHub Pages.

## 12. Requisitos de qualidade

Antes de entregar o projeto:

- Verifique possíveis erros de sintaxe.
- Verifique se todos os botões possuem funcionalidades.
- Verifique se as imagens carregam corretamente.
- Verifique a navegação entre os dez slides.
- Verifique o funcionamento do modo tela cheia.
- Verifique o salvamento dos textos.
- Verifique a restauração dos conteúdos.
- Verifique a responsividade.
- Verifique possíveis sobreposições de elementos.
- Verifique a compatibilidade com GitHub Pages.

Informe claramente quais testes foram realizados e quais não puderam ser realizados.

## 13. Formato da entrega

Entregue os três códigos completos e escritos separadamente:

1. index.html completo.
2. style.css completo.
3. app.js completo.

Não entregue apenas pequenos trechos ou sugestões de alterações.

Não omita partes do código.

Não transforme os slides completos em imagens estáticas.

Todos os títulos, textos, botões e elementos principais deverão ser construídos em HTML e CSS, permitindo modificações futuras.

O resultado deverá ser um site de apresentação acadêmica interativo, criativo, moderno, com estética retrô de Pokémon, imagens animadas com aparência 3D, navegação funcional, edição de conteúdo e ocupação completa da tela.

Priorize a fidelidade ao PDF original, mantendo sua identidade visual, organização e conteúdo, mas aproveitando as possibilidades de interatividade de um site.

Caso seja necessário realizar alguma alteração visual em relação ao PDF, explique o que foi alterado e o motivo.
