# ritmo. Loja de academia e pijamas

E-commerce de demonstração em HTML, CSS e JS puros (sem build). Abra `index.html` no navegador.

Visual do design system **Rodrigo Santana**: fundo claro, Plus Jakarta Sans 800 com Instrument Serif itálico, roxo `#7b2cff` para ação e tangerina `#ff6b00` para destaque.

## Páginas (rotas por `#`)
- `#inicio` vitrine: banners dos departamentos, atalhos de categoria, mais vendidos, novidades e promoções
- `#categoria-academia`, `#categoria-pijamas`, `#categoria-leggings`... listagem com filtros (categoria, tamanho disponível, preço, promoção), ordenação e contagem
- `#produto-<id>` cor, tamanho (com esgotados), tabela de medidas, quantidade, frete por CEP, zoom na foto e relacionados
- `#sacola` quantidades, remover com "Desfazer", mover para favoritos, cupom (`RITMO10`), frete e resumo com preço no Pix
- `#checkout` contato, entrega e pagamento (Pix, cartão ou boleto) com validação por campo
- `#pedido-<n>` confirmação · `#favoritos` · `#busca` · `#ajuda`

Sacola, favoritos e pedidos ficam salvos no navegador. Frete, pagamento e pedidos são simulados e nada é cobrado.

Fotos reais do Pexels em `assets/produtos/` (origem em `assets/produtos/CREDITOS.md`). A primeira cor de cada produto é a da foto.
