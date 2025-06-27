# Projeto 1 (Sprint 1) - Artificial Intelligence

## Sobre o Projeto

Este repositório contém a aplicação **Gerenciador de Cadastramentos**, desenvolvida como parte da avaliação individual da Sprint 1. <br>
O objetivo foi construir um sistema front-end para cadastro e listagem de pessoas com armazenamento dos dados em `localStorage`.

A proposta é entregar uma solução simples, funcional e visualmente clara para registro de informações como nome, data de nascimento, telefone e email.

## Desenvolvimento e Estratégia

Durante o desenvolvimento, optei por separar a aplicação em três partes principais:

- Um **formulário** limpo, com campos obrigatórios e validação de entrada.
- Uma **tabela dinâmica** para listar os cadastros de forma organizada.
- Utilização de **armazenamento local** com `localStorage` para manter os dados persistentes mesmo após o recarregamento da página.

Todo a estilização foi feita com foco na legibilidade, dividindo o layout em duas seções principais (formulário e listagem). A estilização utiliza sombras suaves, cantos arredondados e fontes legíveis.

## Dificuldades Encontradas

- Ajustar o espaçamento e alinhamento das colunas na tabela, de forma que os dados não ficassem sobrepostos.
- Garantir que o formulário validasse corretamente formatos de telefone e e-mail.
- Organizar a visualização dos dados sem o uso de frameworks ou bibliotecas externas, o que exigiu manipulação manual do DOM com JavaScript.
- Trabalhar com `localStorage` sem sobrescrever os registros e mantendo os IDs únicos.

## Tecnologias Utilizadas

- **HTML5:** estrutura semântica da página e formulários.
- **CSS3:** estilização responsiva com foco em contraste e clareza visual.
- **JavaScript (ES6+):** lógica de cadastro, validação, manipulação de DOM e interação com `localStorage`.
- **localStorage API:** armazenamento persistente dos dados diretamente no navegador, sem necessidade de servidor.
- **Flexbox:** utilizado para alinhar e distribuir o layout em colunas de forma fluida.
- **Git:** versionamento de código.
- **GitHub:** hospedagem e controle do projeto na branch `italo-dias`.

## Estrutura das Pastas 
    / (Raiz do repositório na branch italo-dias)

    ├── .gitignore
    ├── README.md
    ├── index.html                    # Página principal com formulário e tabela
    ├── /assets/
    │   └── /css/
    │   │   └── style.css             # Estilo visual de toda a aplicação
    │   └── /img/
    │       └── background.jpg        # Imagem de fundo do layout principal
    ├── /js/
    │   ├── cadUser.js                # Lógica de cadastro e validação de formulário
    │   └── listUser.js               # Lógica de exibição, listagem e exclusão de usuários

### Autor: Italo Dias dos Santos
