# Haskel Project — site

Site estatico. Quatro paginas, sem build, sem dependencia.

## Estrutura

```
haskel-site/
├── index.html      pagina inicial
├── services.html   servicos e pedras (os 8 servicos, as 6 pedras, trabalhos recentes)
├── about.html      quem somos: missao, valores, trade, contato
├── offcuts.html    offcuts (o que esta no rack essa semana)
├── styles.css      CSS compartilhado pelas quatro paginas
├── script.js       JS compartilhado pelas quatro paginas
├── images/         suas fotos (ver images/LEIA-ME.txt)
└── README.md
```

CSS e JS ficavam dentro do `index.html`. Agora estao em `styles.css` e
`script.js`, que as quatro paginas usam. Mexeu no visual ou no comportamento?
Mexe so num lugar e vale pras quatro.

### Por que quatro paginas

Antes era uma pagina longa com abas (Materials / Services / Why us) e cinco
links da nav apontando pra ancoras dentro dela. Agora cada assunto tem a sua
pagina e o proprio endereco, o que tambem ajuda no Google.

A nav e o rodape sao iguais nas quatro paginas. A pagina atual e marcada com
`aria-current="page"` no link — e so isso que acende o item na nav.

### O `script.js` e a classe `js`

Cada pagina tem um script curto no `<head>` que poe a classe `js` no `<html>` e
arma um watchdog de 4s. O `script.js` cancela esse watchdog quando carrega.

Isso existe porque o efeito de fade-in esconde o conteudo (`opacity:0`) ate o JS
revelar. Se o `script.js` nao carregasse, a pagina inteira ficaria invisivel
abaixo do hero. Com o watchdog, se o arquivo nao chegar em 4s a classe `js` sai
e **todo o conteudo aparece**, so que sem animacao. Nao remova esse bloco.

## Estoque de offcuts

O `offcuts.html` esta com **seis cards de exemplo**. Antes de divulgar a pagina,
troque por pecas reais: material, medida, espessura, acabamento e situacao.

A situacao é a `<span class="oc-status ...">`:

- `in` — Available (rosa)
- `low` — Last one (laranja)
- `out` — Reserved (cinza)

Pode ter quantos cards quiser, a grade se ajusta sozinha.

## Deploy na Vercel

### Opcao A — arrastar (mais rapido, sem git)

1. Entre em https://vercel.com e crie a conta
2. Menu **Add New → Project → Deploy** e arraste a pasta `haskel-site`
3. Framework Preset: **Other**. Nao mexa em build command nem output directory
4. Deploy. Sai um endereco tipo `haskel-site.vercel.app`

### Opcao B — via GitHub (recomendado pra atualizar depois)

O repositorio `Haskel-Projects` ja tem o site dentro da pasta `haskel-site/`,
entao a raiz do repositorio NAO tem `index.html`. Sem dizer isso pra Vercel o
deploy quebra com:

```
Error: No Output Directory named "public" found after the Build completed.
```

Isso ja esta resolvido pelo `vercel.json` na raiz do repositorio:

```json
{
  "outputDirectory": "haskel-site"
}
```

Na Vercel: **Add New → Project → Import** o repositorio, Framework Preset
**Other**, e deixe build command e output directory vazios — o `vercel.json`
cuida do resto. Depois disso todo `git push` publica sozinho.

Alternativa (sem `vercel.json`): em **Settings → Build and Deployment →
Root Directory**, coloque `haskel-site`.

### Dominio proprio

Settings → Domains → Add. A Vercel mostra os registros DNS pra apontar no seu registrador.

## Formularios

O caminho principal e o botao **Book a free measure**, que vai pro `/book` do
Ops. Os formularios de email continuam como segunda opcao: abrem o app de email
ja preenchido, sem servidor.

Cada formulario de call back aceita dois atributos opcionais, pra cada pagina
manter o seu texto (a de offcuts usa os dois):

```html
<form class="inline-form" data-lead="Offcuts page"
      data-subject="Offcut enquiry - call back request" data-about="an offcut">
```

Se quiser que o lead caia direto no email sem abrir o app, use Formspree (plano
gratis): crie o form em https://formspree.io, pegue o endpoint e troque o
`mailto:` do `script.js` por um `fetch` pro endpoint.

## Editar textos

O texto de cada pagina esta no `.html` dela. Telefone e email aparecem em:
- nav (botao), nas quatro paginas
- secao Contact (`index.html` e `about.html`)
- rodape, nas quatro paginas
- variavel `EMAIL` no `script.js`

## Antes de divulgar

- Fotos reais em `images/` com os nomes de `images/LEIA-ME.txt`
- Reviews reais e `GOOGLE_REVIEW_URL` preenchido no `script.js` (sem a URL os
  cards nao viram link, pra nao entregar link morto)
- Nome e bairro reais nos cards de trabalhos recentes (`services.html`)
- ABN, licenca e public liability no bloco de trade (`about.html`) — estao como
  comentario HTML ate alguem preencher

A lista completa esta no `PLAN.md` na raiz do repositorio, secao 3.
