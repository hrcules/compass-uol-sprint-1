# Cadastro de pessoas 
 

## Índice 
- <a href = "#-Descricao"> Descrição </a>
- <a href = "#-funcionalidades"> Funcionalidades do projeto </a>
- <a href = "#-layout"> layout </a>
- <a href = "#-tecnologias"> Tecnologias utilizadas </a>
- <a href = "#-executar"> Como executar esse projeto </a>
- <a href = "#-dificuldades"> Dificuldades enfrentadas </a>
- <a href = "#-padrao"> Padrão Factory </a>

## Descrição
Este projeto é um sistema web simples para cadastro e gerenciamento de pessoas, desenvolvido com HTML, CSS e JavaScript. Ele foi criado como parte da Sprint 1 do programa de formação em Inteligência Artificial da Compass UOL.

O objetivo principal é permitir que o usuário cadastre pessoas com seus dados básicos e, posteriormente, visualize, busque, consulte e exclua essas informações diretamente no navegador, utilizando localStorage como mecanismo de armazenamento.
## Funcionalidades do projeto 
- Cadastro de pessoas com:

   ◦ Nome 

   ◦ Data de nascimento

   ◦ Telefone (com máscara automática)

   ◦ E-mail

- Validação de campos obrigatórios

- Exibição de mensagem de sucesso ao cadastrar

- Listagem completa dos cadastros

- Busca por nome ou e-mail em tempo real

- Consulta individual de dados com alerta

- Exclusão de registros da lista

- Armazenamento dos dados no navegador (sem servidor)

- Aplicação do padrão de projeto Factory
## Layout 
Página 1
![Tela de cadastro](assets/Tela%201.PNG)
Página 2
![Texto alternativo](assets/tela%202.PNG)
## Tecnologias utilizadas
- HTML5 – Estrutura da interface

- CSS3 – Estilização das páginas

- JavaScript (ES6) – Lógica do sistema

- LocalStorage – Armazenamento dos dados no navegador


## Como executar esse projeto
```bash 
#Clone o repositório (ou baixe os arquivos)
git clone <https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git>
# 2. Acesse a pasta do projeto
cd sprint-1-junho

# 3. Abra a pasta no VS Code (ou no seu editor preferido)
code .

# 4. Execute o arquivo index.html
#    Você pode:
#    - Dar dois cliques sobre o arquivo index.html
#    - Ou usar a extensão Live Server no VS Code

# 5. Na página de cadastro:
#    - Preencha os dados e clique em "Cadastrar"

# 6. Clique no link "Ver Lista de Pessoas"
#    - Na lista, é possível buscar, consultar e excluir registros
```
Os dados ficam salvos automaticamente no navegador usando localStorage, mesmo após atualizar ou fechar a página. no localStorage, mesmo que você feche ou atualize a página.

## Dificuldades enfrentadas 
- Entendimento inicial sobre como organizar a estrutura de pastas

- Aprendizado do uso do GitHub e versionamento de código

- Compreensão do padrão Factory e do funcionamento do localStorage

- Ajuste correto dos caminhos entre os arquivos HTML, CSS, JS e imagens
## Uso do Padrão Factory
 - Para aplicar o padrão de projeto Factory, foi criado um arquivo factory.js que contém uma função responsável por construir os objetos de pessoa de forma organizada. Essa função é utilizada no momento do cadastro para garantir uma estrutura padronizada dos dados.
 - Essa função foi incluída no HTML por meio da tag <script src="js/factory.js"></script>, antes do cadastro.js, para garantir que esteja disponível no escopo global.
## Autora 

Vitória Iani M. Braga

Projeto desenvolvido como parte do programa de formação em Inteligência Artificial (Sprint 1 - Compass UOL)