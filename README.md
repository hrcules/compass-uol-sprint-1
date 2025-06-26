# Projeto 1 (Sprint 1) - Artificial Intelligence  
Avaliação da primeira sprint do **Scholarship Compass UOL** para formação em Inteligência Artificial para AWS.  
**Sistema de Cadastro - Sprint 1 | Compass UOL**

**Maria Sabina de Sousa**


# 🎧 The SwiftCore

O The SwiftCore é um sistema simples de cadastro de ouvintes, desenvolvido com HTML, CSS e JavaScript puro. Ele salva os dados direto no navegador usando `localStorage`.

## 💜 Por que escolhi esse tema?

Eu queria fazer mais do que só um sistema de cadastro genérico. Quis dar sentido.

Fiquei muito feliz em ter conseguido essa vaga de estágio na Compass UOL. Durante a entrevista, comentei sobre um projeto da faculdade que envolvia música e machine learning — era um sistema que previa a duração de músicas de bandas. E como música sempre esteve muito presente na minha vida, resolvi trazer essa referência pra esse desafio.

Sou muito fã da Taylor Swift, e foi daí que veio o nome do projeto: **The SwiftCore**. Pensei como se fosse uma plataforma de streaming fictícia, e esse sistema seria uma ferramenta interna para cadastrar os ouvintes da plataforma.

Foi uma forma de conectar minha história, meus gostos pessoais e o momento profissional que estou vivendo agora.

---

## 🛠 O que o sistema faz

- Permite cadastrar ouvintes com nome, data de nascimento, telefone e e-mail
- Mostra a lista de ouvintes cadastrados
- Permite deletar um ouvinte da lista
- Salva tudo no `localStorage` do navegador (não precisa de banco de dados)
- Organiza a lógica usando o padrão **Factory Function**

---

## 🧩 Tecnologias usadas

- HTML5  
- CSS3  
- JavaScript (ES6)  
- `localStorage`  
- Git e GitHub

---

## 📁 Estrutura de pastas

```plaintext
src/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── app.js               # lógica principal
    ├── listenerFactory.js   # cria os objetos de ouvintes
    └── listenerStorage.js   # salva, busca e deleta ouvintes

---
