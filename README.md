<div align="center">

# 🦁 Sistema de Cadastro NaturraZoo

*Projeto desenvolvido para a Sprint 1 do estágio Compass.*

</div>

 
Para o desafio da Sprint 1, desenvolvi este sistema de cadastro com a temática de um zoológico, o NaturraZoo. Meu objetivo foi criar uma aplicação simples e eficiente para gerenciar o fluxo de visitantes, permitindo criar, consultar e deletar seus registros. Para tornar isso prático, todas as informações são salvas diretamente no navegador.



## 🚀 Desenvolvimento do Projeto
Meu ponto de partida para este projeto foi a tarefa de criar um sistema de cadastro simples. Para deixar o desafio mais interessante, decidi aplicar a temática de um zoológico.

A primeira decisão de arquitetura foi separar o sistema em duas páginas (`index.html` e `consulta.html`) para ter uma melhor organização do código e da experiência do usuário. A identidade visual, com uma imagem de fundo temática e um logo, foi pensada para criar uma imersão nesse contexto de parque.

No arquivo `arquivo.js`, implementei a lógica de negócio seguindo o **Padrão Factory** para a criação dos objetos de visitante. Para a persistência dos dados entre as páginas, utilizei a API `localStorage`, que se mostrou uma solução eficaz e direta. Um ponto importante da implementação foi tornar o script "inteligente", fazendo com que ele verifique em qual página está para carregar somente as funções necessárias, evitando erros no console.


---

## 📂 Estrutura de Pastas

A estrutura do repositório está organizada da seguinte forma, a partir da raiz:

```text
/ (Raiz do repositório)
|
├── .gitignore                # Define quais arquivos e pastas o Git deve ignorar.
├── README.md                 # A documentação que você está lendo agora.
└── cadastro-zoo/             # Pasta com todos os arquivos da aplicação.
    |
    ├── index.html            # Página principal para o cadastro de visitantes.
    ├── consulta.html         # Página para consultar e remover os visitantes cadastrados.
    ├── style.css             # Folha de estilo centralizada para o projeto.
    ├── arquivo.js            # Script único com toda a lógica da aplicação.
    └── imagens/              # Pasta que armazena as imagens do projeto.
        ├── logo.png          # Logo do zoológico, exibido no cabeçalho.
        └── zoo.png           # Imagem de fundo da página de cadastro.
```

## 🛠️ Dificuldades Encontradas

O principal desafio que encontrei durante o desenvolvimento foi na parte de estilização (`CSS`). Eu queria que o logo no cabeçalho ficasse maior para ter mais destaque, mas toda vez que eu aumentava sua altura, a barra do cabeçalho se esticava junto.

Depois de algumas tentativas e pesquisas, a solução que apliquei foi usar margens negativas no `CSS`. Essa técnica me permitiu controlar o tamanho visual do logo sem impactar o layout da barra. Embora funcione bem para este projeto, tenho ciência de que é uma técnica que pode não ser a mais ideal para todos os cenários, mas foi a que melhor resolveu o problema prático que enfrentei.

---

## ⚙️ Como Utilizar o Sistema

Existem duas maneiras de baixar e executar o projeto. Escolha a que preferir.

### Opção 1: Download Direto (Recomendado)

1.  Acesse a branch do projeto no GitHub clicando no link abaixo:
    
    * [Clique aqui para acessar a branch do projeto](https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho/tree/vitorio-rufino)
2.  Clique no botão verde **`< > Code`** e, em seguida, na opção **`Download ZIP`**.
3.  Após o download, **extraia o arquivo `.zip`** em uma pasta de sua preferência.
4.  Abra a pasta que foi extraída (o nome será `sprint-1-junho-vitorio-rufino`) e navegue até o diretório `cadastro-zoo`.
5.  Dentro da pasta `cadastro-zoo`, clique duas vezes no arquivo `index.html` para abrir a aplicação.

### Opção 2: Para Desenvolvedores (usando Git)

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git
    ```

2.  **Acesse o diretório do repositório:**
    ```bash
    cd sprint-1-junho
    ```

3.  **Mude para a branch do projeto:**
    ```bash
    git checkout vitorio-rufino
    ```

4.  **Acesse a pasta do projeto:**
    ```bash
    cd cadastro-zoo
    ```

5.  **Abra a aplicação:**
    Abra o arquivo `index.html` no seu navegador para iniciar.
## 💼 Tecnologias Utilizadas

* `HTML5`
* `CSS3`
* `JavaScript`
* Web Storage API (`localStorage`)

---

## 👨‍💻 Autor

Vitório Kauã Rufino de Sousa

Vitoriokaua891@gmail.com
