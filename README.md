# Projeto 1 - Sprint 1 | Inteligência Artificial

## 🧠  SOBRE O PROJETO

Este projeto foi desenvolvido como parte da Sprint 1 do programa de formação em Inteligência Artificial promovido pela Compass UOL em parceria com a AWS. O desafio proposto foi criar um Sistema de Cadastro de Pessoas, com funcionalidades básicas de CRUD (Create, Read, Delete), organização modular do código e uso do padrão de projeto Factory.

O objetivo principal é consolidar conhecimentos iniciais de desenvolvimento web, aplicando JavaScript, HTML e armazenamento com localStorage. Além disso, o projeto segue o padrão de organização com Factory.

***

📁 ESTRUTURA DE PASTAS

```basht
├── 📁 CSS/                  → Estilos visuais da aplicação
│   └── style.css            → Layout, cores, responsividade e modais
│ 
├── 📁 Images/               → Armazena todos os ícones usados
│   ├── buscar.png
│   ├── calendario.png
│   ├── confirmar.png
│   ├── editar.png
│   ├── email.png
│   ├── lixeira.png
│   ├── não.png
│   ├── sim.png
│   ├── telefone.png
│   └── usuario.png
│
├── 📁 JavaScript/           → Contém os arquivos responsáveis pela lógica do sistema
│   ├── factory.js           → Implementa a função `criarPessoa()` (Padrão Factory)
│   └── script.js            → Contém toda a lógica de cadastro, exclusão, busca e DOM
│
├── .gitignore               → Define quais pastas e arquivos o Git deve ignorar.
├── index.html               → Estrutura principal da interface e integração com JS/CSS
└── README.md                → Documento de apresentação e explicação do projeto
```
***

## ⚙️ FUNCIONALIDADES IMPLEMENTADA

📝 Cadastro de Pessoa
  - Nome completo
  - Data de nascimento
  - Número de telefone (formato validado com RegEx)
  - E-mail

🔎 Consulta de Cadastros
  - Campo de busca com filtro em tempo real por nome

🗑️ Exclusão de Cadastro
  - Botão de exclusão com confirmação via modal
  - Exclusão segura com feedback visual

💾 Armazenamento com localStorage
  - Todos os dados cadastrados são armazenados diretamente no navegador via `localStorage`

🧠 Padrão Factory
  - Uso de uma função `criarPessoa()` para centralizar a criação de objetos Pessoa
  - Com validação e encapsulamento da lógica de instanciamento

📦 Modal de Confirmação
  - Antes de finalizar o cadastro, os dados são exibidos para o usuário revisar
  - Garante que nenhum dado errado seja salvo sem revisão

✅ Feedback Visual
  - Mensagem de sucesso estilizada no canto inferior
  - Confirmação de ações como cadastro e exclusão

***

## 🛠️ TECNOLOGIAS UTILIZADAS

- `JavaScript`: Manipulação do DOM e lógica da aplicação
- `HTML5`: Estrutura da interface
- `CSS3`: Estilos visual
- `localStorage`: Armazenamento local dos dados no navegador
- `Padrão Factory`: Organização da criação de objetos Pessoa

***

## 🧪  Detalhes do Desenvolvimento
- Foi implementado um sistema modular com separação clara de responsabilidades:
  - HTML = estrutura
  - CSS = estilo
  - JS = lógica (dividida em arquivo de lógica geral + arquivo de criação de objeto)

- A função `criarPessoa()` está protegida com validações para evitar dados inválidos
- Todos os cadastros recebem um `id` único com base no `Date.now()`
- O campo de telefone valida o formato (ex: (00) 00000-0000) com `pattern`
- A função de busca é dinâmica e filtra os cadastros enquanto o usuário digita
- Os modais de confirmação e exclusão melhoram a usabilidade e segurança

***

## 🚧  Dificuldades Encontradas
Durante o processo de desenvolvimento, enfrentei alguns desafios:
  - **⚠️ Uso do `localStorage`:** Uma das dificuldades foi compreender e aplicar corretamente o uso do `localStorage` para persistir dados. Foi necessário entender que o `localStorage` só armazena strings, então precisei utilizar `JSON.stringify()` para salvar os objetos e `JSON.parse()` para recuperá-los. Além disso, foi importante garantir que os dados fossem atualizados corretamente sem sobrescrever cadastros anteriores.
  - **⚠️ Ordem de carregamento de scripts:** Precisei garantir que o `factory.js` fosse carregado antes de `script.js`, pois este depende da função `criarPessoa`.
  - **⚠️ Validação do telefone com expressão regular:** Inicialmente os cadastros eram salvos com telefones inválidos, então implementei `pattern` e `title` no HTML para melhorar a usabilidade e padronizar o formato.
  - **⚠️ Evitar duplicação de código:** Organizei funções utilitárias como `lerLocalStorage()`, `salvarLocalStorage()` e `exibirMensagem()` para evitar repetição e facilitar a manutenção do código.
  - **⚠️ Modais com lógica interativa:** Implementar a confirmação e edição via modal exigiu lidar com escopo de variáveis e eventos que precisavam ser reutilizados sem conflitos.

***

## 🖥️ Como Utilizar o Sistema
1. **Clone o repositório:**

   ```bash
   git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git
   ```

2. **Acesse o diretório do repositório:**

   ```bash
   cd sprint-1-junho
   ```

3. **Mude para a branch do projeto:**

   ```bash
   git checkout iara-rodrigues-beserra
   ```

4. **Abra a aplicação:** Abra o arquivo `index.html` no seu navegador para iniciar.

5. Preencha os campos do formulário com os dados da pessoa.

6. Clique em Cadastrar.

7. Confirme os dados no modal que será exibido.

8. O cadastro será salvo localmente (mesmo que recarregue a página).

9. Use o campo de busca para filtrar cadastros por nome.

10. Para excluir, clique em Excluir no cadastro desejado e confirme no modal.

***

## 📌  STATUS DO PROJETO
![Badge Concluído](http://img.shields.io/static/v1?label=STATUS&message=CONCLUÍDO&color=brightgreen&style=for-the-badge)

***

## 👤  Autora
Iara Rodrigues Beserra