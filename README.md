# Sistema de Cadastro de Usuários

Este projeto é um sistema simples de cadastro de usuários desenvolvido com HTML, CSS e JavaScript. Ele permite cadastrar, visualizar, editar, excluir e buscar usuários por nome, armazenando os dados no navegador via `localStorage`.

## Objetivo

Este sistema foi criado com fins educacionais para aplicar e praticar:

- Armazenamento de dados com `localStorage`
- Padrão de projeto Factory
- Linguagem de programação JavaScript

## Como foi desenvolvido

O projeto foi dividido em duas páginas principais:

- `index.html`: responsável pelo **cadastro** e **edição** dos usuários.
- `visualizar.html`: onde é possível **listar, buscar, editar e excluir** usuários cadastrados.

Toda a lógica foi implementada com JavaScript, com:

- Um Factory para criação dos objetos de cadastro;
- Armazenamento local com `localStorage`;
- Manipulação da URL para edição (`editId`);
- Manipulação dinâmica da tabela HTML com dados atualizados;
- Mensagens de feedback ao usuário com `textContent` e `setTimeout`.

## Estrutura do Projeto
```bash
├── index.html           # Página principal de cadastro
├── visualizar.html      # Página de visualização dos cadastros
├── style.css            # Estilo geral do sistema
├── imagens              # Imagens utilizadas no README
├── js/
│   ├── script.js        # Lógica da tela de cadastro
│   └── visualizar.js    # Lógica da visualização e busca
└── README.md            # Este arquivo de documentação
```

## Funcionalidades

### Cadastro de Usuário
- Campos obrigatórios: nome, email, celular, CPF e nascimento.
- Gênero personalizado (campo "Outro")
- Edição com `editId` pela URL
- Mensagem de sucesso ao cadastrar ou atualizar

### Visualização de Cadastros
- Lista dos usuários com paginação (20 por página)
- Botões para **editar** e **excluir**
- Botão para **novo cadastro**
- **Busca por nome** com filtro para os nomes do usuários
- Botão de limpar e voltar à visualização completa

## Como Usar

1. Clone ou baixe o repositório:
2. Abra o arquivo index.html para iniciar o cadastro.
3. Acesse visualizar.html para visualizar, buscar e gerenciar cadastros. 

### Tecnologias Utilizadas

- ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)  
- ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)  
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)  
- ![LocalStorage](https://img.shields.io/badge/LocalStorage-DBDBDB?style=for-the-badge&logo=google-chrome&logoColor=black)


# Demonstração
### Tela de Cadastro

![Tela de Cadastro](imagens/cadastro.png)

### Tela de Visualização

![Tela de Visualização](imagens/visualizar.png)

## Melhorias Futuras
- Validação de CPF, email e celular com expressões regulares
- Busca combinada por nome + CPF
- Design responsivo para celulares e tablets
- Máscaras para CPF  e celular

## Dificuldades
- A maior dificuldade veio na implementação do modelo Factory

## Autoria
Desenvolvido por Larissa Lima Dias de Carvalho