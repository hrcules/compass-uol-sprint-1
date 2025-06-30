# 📦 Projeto 1 – Sistema de Cadastro de Pessoas com JavaScript

Este projeto foi desenvolvido como parte da **Sprint 1** do programa *Scholarship Compass UOL – Formação em Inteligência Artificial para AWS*. O objetivo é criar um sistema web simples para cadastro, consulta e remoção de pessoas, utilizando **JavaScript** e persistência de dados no **localStorage** do navegador.

---

## 🎯 Objetivo

- Permitir o cadastro de pessoas com os campos: **Nome**, **Data de Nascimento**, **Telefone** e **Email**.
- Listar todas as pessoas cadastradas.
- Remover pessoas do cadastro.
- Utilizar o padrão de projeto **Factory** para criação dos objetos.
- Persistir os dados no navegador usando **localStorage**.

---

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- localStorage

---

## 📁 Estrutura de Pastas

```
src/
  pages/
    index.html                # Página de cadastro
    consulta.html             # Página de consulta/listagem
  scripts/
    main.js                   # Lógica principal da aplicação
    personFactory.js          # Factory para criação de pessoas
    storageService.js         # Serviço de persistência no localStorage
  styles/
    style.css                 # Estilos da aplicação
```

---

## 🚀 Como Executar

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Compass-pb-aws-2025-JUNHO/sprint-1-junho.git
   ```
2. **Acesse a pasta do projeto:**
   ```bash
   cd sprint-1-junho/src/pages
   ```
3. **Abra o arquivo `index.html` em seu navegador.**
   - Você pode clicar duas vezes no arquivo ou usar uma extensão de servidor local como o Live Server do VSCode.

---

## 📝 Funcionalidades

### Cadastro de Pessoas

- Preencha o formulário com nome, data de nascimento, telefone e email.
- Clique em **Cadastrar** para salvar a pessoa.
- Os dados são validados (campos obrigatórios, email válido, data de nascimento não pode ser futura).

### Consulta/Listagem

- Clique em **Ver pessoas cadastradas** para acessar a página de consulta.
- Visualize todas as pessoas cadastradas em uma tabela.
- Utilize o botão **Excluir** para remover uma pessoa (confirmação via toast).

### Remoção

- Ao clicar em **Excluir**, uma confirmação é exibida.
- Após confirmação, a pessoa é removida do localStorage e da tabela.

---

## 🏗️ Organização do Código

- `personFactory.js`: Implementa o padrão Factory para criar objetos Pessoa.
- `storageService.js`: Responsável por salvar, recuperar e remover pessoas do localStorage.
- `main.js`: Controla a interação com o DOM, validação de formulários, renderização da lista e exibição de mensagens.

---

## 💡 Observações

- O projeto não utiliza frameworks ou bibliotecas externas de JavaScript.
- O armazenamento é feito apenas no navegador do usuário (localStorage).
- O layout é responsivo e utiliza a fonte [Poppins](https://fonts.google.com/specimen/Poppins).

---

## 👨‍💻 Autor

- Carlos Eduardo – [GitHub](https://github.com/k4duzer4)

---

