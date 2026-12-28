# Banco de Imagens de Referência — Feridas (`/assets/feridas/`)

Esta pasta destina-se às imagens clínicas locais utilizadas na **Etapa 1 — Apoio Visual** da seção de **Feridas** do aplicativo **Pele (APS Porto Alegre / SUS)**.

Por padrão, o aplicativo exibe ilustrações vetoriais esquemáticas (SVGs semânticos inline) para garantir carregamento instantâneo e **zero erros 404** enquanto as fotografias locais não forem adicionadas.

## Mapeamento de Arquivos

Salve suas imagens exatamente com os nomes abaixo nesta pasta (`assets/feridas/`):

| # | Categoria Clínica | Nome do Arquivo |
|---|---|---|
| 1 | Necrose seca e exsudato purulento | `necrose-seca-exsudato-purulento.jpg` |
| 2 | Esfacelo / ferida gelatinosa | `esfacelo-ferida-gelatinosa.jpg` |
| 3 | Tecido de granulação | `tecido-granulacao.jpg` |
| 4 | Epibolia e hiperqueratose de borda | `epibolia-hiperqueratose-borda.jpg` |
| 5 | Dermatite ocre | `dermatite-ocre.jpg` |
| 6 | Lesão tumoral / neoplásica | `lesao-tumoral-neoplasica.jpg` |
| 7 | Queimadura de espessura parcial (com e sem bolha) | `queimadura-espessura-parcial.jpg` |
| 8 | Lesão por fricção (skin tear) | `lesao-friccao-skin-tear.jpg` |

## Recomendações de Formato e Dimensões

- **Formato:** `.jpg` (ou `.webp`, atualizando a extensão no array `REFERENCE_IMAGES` em `js/feridas.js`).
- **Proporção sugerida:** paisagem `16:10` ou `4:3` (ex.: `840 × 540 px` ou `960 × 640 px`).
- **Tamanho de arquivo:** idealmente `< 250 KB` por imagem para manter carregamento rápido em conexões móveis.
- **Privacidade / LGPD:** utilize apenas imagens licenciadas/de banco didático ou fotografias devidamente desidentificadas e com consentimento formal para uso educativo/clínico.

## Como Ativar as Imagens Reais

1. Copie os 8 arquivos para esta pasta (`assets/feridas/`) com os nomes listados na tabela acima.
2. Abra `js/feridas.js`.
3. Altere a constante no topo do arquivo de:
   ```js
   var USE_REAL_IMAGES = false;
   ```
   para:
   ```js
   var USE_REAL_IMAGES = true;
   ```
4. Recarregue a página no navegador. As miniaturas da coluna lateral (desktop), da gaveta retrátil (mobile) e do modal de zoom passarão a carregar automaticamente as imagens locais em `assets/feridas/<arquivo>.jpg`.
