# Guia de acessibilidade de bolso

Nosso projeto de IHC (Interação Humano Computador) é um guia prático de acessibilidade, projetado para estar sempre ao seu alcance. Ele serve como uma referência confiável, garantindo que você tenha um direcionamento claro e consistente para tornar seu sistema, site ou aplicação mais acessível a todos.

Esse projeto tem como base o **Guia de Boas Práticas para Acessibilidade Digital** do ***Programa de Cooperação entre Reino Unido e Brasil em Acesso Digital***

Este repositório é a versão em [Docusaurus](https://docusaurus.io/pt-BR/) do [guia original](https://github.com/joseandre25/IHC-G02-Guia-De-Acessibilidade), feito em MkDocs.

## Como rodar

É preciso ter o Node.js 20 ou mais recente.

```bash
npm install
npm start        # ambiente de desenvolvimento
npm run build    # gera o site em build/
npm run serve    # abre o site gerado (a busca só funciona aqui, não no npm start)
```

## Como editar

- O conteúdo fica em `docs/` e a ordem do menu em `sidebars.ts`.
- Para criar um botão "Conceito 📖", use o componente abaixo, com um `id` único na página:

```mdx
<Conceito id="meu-conceito" titulo="Conceito do meu tópico">

Texto da explicação.

</Conceito>
```

## Publicação

Cada push na `main` publica o site no GitHub Pages. Antes do primeiro, em **Settings > Pages > Source**, escolha **GitHub Actions**. O endereço do site se ajusta sozinho ao nome do repositório.

## Autores

| <a href="https://github.com/Tutzs"><img src="https://avatars.githubusercontent.com/u/110691207?s=400&u=0f285ace4b3188bb274e2531ead3691d7161656a&v=4" alt="Arthur Sousa" width="150" /></a> | <a href="https://github.com/DaniloNavesS"><img src="https://avatars.githubusercontent.com/u/89321536?v=4" alt="Danilo Naves" width="150" /></a> | <a href="https://github.com/iancostag"><img src="https://avatars.githubusercontent.com/u/146049457?v=4" alt="Ian Costa" width="150" /></a> |<a href="https://github.com/joseandre25"><img src="https://avatars.githubusercontent.com/u/98027989?v=4" alt="José André" width="150" /></a> | <a href="https://github.com/14luke08"><img src="https://avatars.githubusercontent.com/u/119440440?v=4" alt="Mateus Santos" width="150" /></a>|
|----------|:------:|:------:|:------:|:------:|
|[Arthur Sousa](https://github.com/Tutzs) | [Danilo Naves](https://github.com/DaniloNavesS) | [Ian Costa](https://github.com/iancostag) |[José André](https://github.com/joseandre25) | [Mateus Santos](https://github.com/14luke08) |

## Licença

Distribuído sob a licença [MIT](LICENSE).
