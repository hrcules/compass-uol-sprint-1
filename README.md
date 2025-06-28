# Projeto 1 (Sprint 1) - Artificial Intelligence

Avaliação da primeira sprint do Scholarship Compass UOL para formação em Inteligência Artificial para AWS.

***

## Execução (Código Fonte)

Faça um sistema em JavaScript para armazenamento de dados cadastrais.

**Especificações**:

Passo a passo para iniciar o projeto:

1. Clone o repositório;
2. Substitua o arquivo README.md, colocando sua própria versão;
3. Crie a branch para subir seu código;
4. Faça um arquivo html simples para manipular os dados no cadastro;
5. Desenvolva sua solução colocando seu programa em arquivo.js;
6. Projete o cadastro utilizando o padrão [Factory](https://medium.com/@nile.bits/javascript-factory-design-pattern-a-comprehensive-guide-9266b726ee5c);
7. Os dados mínimos de cadastro são: nome, data de nascimento, telefone e email;
8. Armazene o cadastro aplicando [localStorage](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Client-side_storage#storing_simple_data_%E2%80%94_web_storage), com base [neste código](https://github.com/mdn/learning-area/tree/main/javascript/apis/client-side-storage/web-storage) ;
9. Devem ser permitidas no mínimo as operações de criação, consulta e deleção dos dados de uma pessoa;
10. À medida que for testando o código na máquina local, suba os arquivos no GitHub;
11. Ao escrever o comentário do commit, utilize os [Commits Semânticos]# Cadastro de pessoas 
 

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
### Cadastro de pessoas com:

 -[x]Nome 

 -[x]Data de nascimento

 -[x]Telefone (com máscara automática)

 -[x]E-mail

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
![Tela de cadastro](assets/imagens/tela1.png)
Página 2
![Texto alternativo](assets/imagens/tela2.png)
## Tecnologias utilizadas
- HTML5 – Estrutura da interface

- CSS3 – Estilização das páginas

- JavaScript (ES6) – Lógica do sistema

- LocalStorage – Armazenamento dos dados no navegador


## Como executar esse projeto
```bash 
#Clone o repositório (ou baixe os arquivos)
git clone <URL-do-repositório>
# 2. Acesse a pasta do projeto
cd nome-da-pasta-do-projeto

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

Projeto desenvolvido como parte do programa de formação em Inteligência Artificial (Sprint 1 - Compass UOL)(https://blog.geekhunter.com.br/o-que-e-commit-e-como-usar-commits-semanticos/) .

*Dica 1: lembre de adicionar debug (com console.log()) no seu código para ajudá-lo a identificar e corrigir erros.*

*Dica 2: Além do link de referência do localStorage, há vídeos como estes:*

* [Como gravar dados](https://youtu.be/DvSAbX9o7Uo?feature=shared)
* [Como ler dados](https://youtu.be/IP30D8KqeNE?feature=shared)
* [Como atualizar e remover dados](https://youtu.be/26zf4Gc4sT4?feature=shared)

***

## O que será avaliado?

* Código em JavaScript, conforme proposta;
* Execução das atividades na ordem proposta;
* Organização geral do código fonte:
  * Estrutura de pastas;
  * Estrutura da logica de negócio;
  * Otimização do código fonte (evitar duplicações de código);
* Objetividade do README.md.

***

## Entrega

* Seguir a regra: **o trabalho deve ser individual**;
* Criar uma branch no repositório com o formato nome-sobrenome (Exemplo: daiane-santos);
* Subir o trabalho na branch com um README.md:
  * documentar detalhes sobre como a avaliação foi desenvolvida;
  * apresentar as dificuldades conhecidas;
  * explicar como utilizar o sistema;
  * colocar o autor;
* 🔨 colocar o código fonte desenvolvido (observar estruturas de pastas);
* O prazo e o repositório de entrega estão descritos nas **Informações** iniciais do curso no [AIR Learning](<https://learning.compass.uol/>).

***

## Vídeo
Seguir o modelo presente na página **Projeto 1** na seção _Entrega de vídeos_ do curso no [AIR Learning](<https://learning.compass.uol/>).