# Projeto 1 (Sprint 1) - Artificial Intelligence

Avaliação da primeira sprint do programa Scholarship Compass UOL, com foco em formação em Inteligência Artificial para a AWS.

O projeto consistiu no desenvolvimento de uma aplicação web para cadastro e gerenciamento de pessoas, utilizando HTML, CSS, JavaScript e localStorage. Também foi aplicado o padrão Factory para a criação de objetos. O objetivo foi reforçar a lógica de programação, organização de código.

***
# 📁 Estruturas de Pasta

├── 📁 css/                  → Estilos visuais da aplicação

│   └── style.css            → Layout, cores, responsividade e modais

├── 📁 Js/           → Contém arquivo responsável pela lógica do sistema

│   └── index.js            → Contém toda a lógica de cadastro, exclusão, busca e função criarPessoa() (Padrão Factory)

├── 📁 html/  

│   └── index.html  → Estrutura principal da interface e integração com JS/CSSs

├── .gitignore               → Define quais pastas e arquivos o Git deve ignorar.

└── README.md                → Documento de apresentação e explicação do projeto

***
# Funcionalidades:

- Cadastro de pessoas com os seguintes campos:
    - Nome
    - Data de nascimento
    - Telefone
    - E-mail
- Armazenamento local utilizando localStorage do navegador.
- Listagem de todos os cadastros feitos.
- Exclusão de cadastros.
- Consulta de cadastros realizados.

***
# Dificuldades Encontradas

- Tive dificuldade para implementar o salvamento de dados no Local Storage, principalmente para compreender como manipular e persistir as informações corretamente.
- Enfrentei obstáculos para entender e aplicar o padrão de projeto Factory, especialmente no que diz respeito à sua estrutura e à forma como ele facilita a criação flexível de objetos.

***
# Tecnologias Utilizadas

- JavaScript: Manipulação do DOM e lógica da aplicação
- HTML5: Estrutura da interface
- CSS3: Estilos visual
- localStorage: Armazenamento local dos dados no navegador
- Padrão Factory: Organização da criação de objetos Pessoa

***
# Como Executar a Aplicação:
Para visualizar e testar a minha versão da aplicação localmente:

- Clone o repositório diretamente da minha branch, que está identificada com meu nome:

  - git clone -b agnes-ludmila https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git

- Acesse a pasta do projeto:

  - Abra o arquivo index.html, que está dentro da pasta html, em qualquer navegador:

  - Caminho completo: SPRINT-1-JUNHO/html/index.html

  - Você pode dar um duplo clique no arquivo ou arrastá-lo para a janela do navegador

A aplicação será carregada e estará pronta para uso
***
# Como Utilizar o Sistema:

 - Preencha os campos com os dados de cadastro.

 - Clique no botão "Register";

 - Os dados cadastrados aparecerão na tela.

 - Utilize a caixa de pesquisa para procurar usuários já cadastrados;

 - Para apagar registros, clique no emoji de lixeira/remover (🗑️);

 - Os dados são armazenados no localStorage, então continuarão disponíveis mesmo após fechar o navegador.

***
# Status do Projeto

- Concluído e funcional.

***
# Autora

- **Agnes Ludmila**  
Estudante de Ciência da Computação — Universidade Estadual da Paraíba (UEPB)
