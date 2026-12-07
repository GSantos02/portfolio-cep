# Portfólio interativo com consulta de CEP

Aplicação web desenvolvida no Estudo Dirigido de desenvolvimento web.
Apresenta o portfólio do autor (Gabriel) e permite consultar um endereço a partir do CEP, usando a API pública [ViaCEP](https://viacep.com.br).

## Finalidade

Reunir HTML, CSS, JavaScript e consumo de API em uma única aplicação: um portfólio com projetos, formulário de contato e uma ferramenta de consulta de CEP.

## Funcionalidades

- Saudação de boas-vindas conforme o horário (bom dia, boa tarde, boa noite).
- Data e hora atualizadas a cada segundo.
- Alternar entre tema claro e escuro (a escolha fica salva no navegador).
- Aumentar e diminuir o tamanho do texto.
- Consulta de CEP com `fetch()` na API ViaCEP, com indicador de carregamento e tratamento de CEP inválido, CEP não encontrado e falha de comunicação.
- Formulário de contato com validação (campos obrigatórios e formato do e-mail) e mensagem de confirmação.
- Lista de mensagens enviadas criada dinamicamente pelo DOM.
- Layout responsivo (computador e celular) com `@media`.

## Tecnologias

HTML5, CSS3 (Flexbox e `@media`), JavaScript (DOM, eventos, `fetch`, `async/await`, `localStorage`) e API ViaCEP.

## Estrutura

```
index.html
css/style.css
js/script.js
README.md
```

## Como executar

Abra o arquivo `index.html` em qualquer navegador (é necessário internet para a consulta de CEP).

## Publicação

Publicado com GitHub Pages a partir da branch `main`.
