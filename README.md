# 🎧 The SwiftCore – Sistema de Cadastro de Ouvintes

Projeto desenvolvido como parte da **Sprint 1** do programa *Scholarship Compass UOL – Formação em Inteligência Artificial com foco em AWS*.

O sistema permite o cadastro, listagem e remoção de ouvintes, com os dados armazenados diretamente no navegador via **localStorage**. Foi criado com base em uma inspiração pessoal, conectando minha trajetória com a proposta técnica do desafio.

---

## 💡 Sobre o Projeto

Durante o processo seletivo da Compass UOL, compartilhei um projeto acadêmico que misturava música e machine learning. A música sempre esteve presente na minha vida, então decidi seguir por essa linha no desafio da sprint.

Sou fã da Taylor Swift, e o nome **The SwiftCore** surgiu como uma homenagem. Imaginei uma plataforma de streaming fictícia onde este sistema seria usado internamente para gerenciar o cadastro de ouvintes.

---

## 🎯 Funcionalidades

- Cadastro de ouvintes com os campos: **Nome**, **Data de Nascimento**, **Telefone** e **E-mail**
- Listagem dinâmica dos ouvintes cadastrados
- Remoção de ouvintes da lista com confirmação
- Armazenamento local dos dados via `localStorage`
- Código modular e uso de **Factory Function** para criação dos objetos

---

## 🛠 Tecnologias Utilizadas

- HTML5  
- CSS3  
- JavaScript (ES6)  
- localStorage  
- Git & GitHub

---

## 📁 Estrutura de Pastas

```plaintext
src/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── app.js             # Lógica principal da aplicação
    ├── criarOuvinte.js    # Criação dos objetos de ouvintes (Factory)
    └── salvarOuvinte.js   # Gerenciamento do localStorage
```

---

## 🚀 Como Executar

Clone o repositório diretamente na branch `maria-sousa`:

```bash
git clone -b maria-sousa https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git
```

Acesse a pasta do projeto:

```bash
cd sprint-1-junho/src
```

Abra o arquivo `index.html` no navegador:

Você pode abrir clicando duas vezes ou usar a extensão Live Server no VSCode.

---

## 📝 Observações

- O projeto é feito com tecnologias nativas (sem frameworks)
- Os dados são armazenados apenas no navegador, sem uso de backend
- A interface é simples, funcional e responsiva

---

## 👩‍💻 Autora

**Maria Sabina de Sousa**