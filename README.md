# Meu Portfolio

Site estático da rfcb solutions, publicado em [www.rfcb.pt](https://www.rfcb.pt) através da Vercel. Não tem backend nem passo de build.

## Estrutura

- `index.html`: conteúdo da página
- `styles.css`: estilos
- `script.js`: idioma, menu mobile, janela de contacto, assunto pré-preenchido pelos serviços e envio do formulário
- `motion.js`: scroll suave, animações, cores das secções, lente da abertura que revela o código, transição página a página entre secções e indicador de secção (desligados com "reduzir movimento")
- `skills.js`: demonstrações animadas dos cartões de tecnologia
- `vendor/`: GSAP, ScrollTrigger e Lenis, alojados no próprio site
- `translations.js`: textos em PT, EN, DE e ES
- `fonts/`: fontes Bricolage Grotesque, Instrument Serif, DM Sans e JetBrains Mono (licença OFL), alojadas no próprio site
- `demos/`: demonstrações com marcas fictícias (`cafe`, `barbearia`, `loja`), cada uma com `index.html`, `style.css` e `app.js`; não são indexadas (`noindex`)
- `img/`: capturas do projeto em destaque e das demonstrações, em WebP
- `vercel.json`: cabeçalhos de segurança, incluindo o CSP
- `banner.html`: fonte da imagem `og-image.png` (1200×630, captura do elemento `#capture-area`); não é publicado (ver `.vercelignore`)

## Serviços e preços

Os serviços estão em `index.html` (secção `#services`) e os textos e preços "a partir de" em `translations.js`, nas chaves `svc…Price` das quatro línguas. Os mesmos preços estão nos dados estruturados (JSON-LD) no `<head>`; ao mudar um preço, muda-o nos dois sítios.

## Correr localmente

```bash
npx serve .
```

## Formulário de contacto

O formulário envia as mensagens através da [Web3Forms](https://web3forms.com). A `access_key` no `index.html` é pública por natureza e não é uma password.

A proteção contra spam usa o hCaptcha, com a sitekey partilhada que a Web3Forms indica para o plano gratuito. O script só é carregado quando alguém abre o formulário. Para o captcha ser exigido no servidor, tem de estar ativo no painel da Web3Forms, em **Block Spam**.

## Ativar o botão do CV

1. Coloca o ficheiro na raiz do projeto com o nome `cv.pdf`.
2. Em `index.html`, remove o atributo `hidden` do link `Download CV`.

## Cabeçalhos de segurança

O CSP só permite scripts e estilos alojados no próprio site ou servidos pelo hCaptcha. Um serviço externo novo, ou CSS e JS diretamente no HTML, obriga a atualizar o `vercel.json`.
