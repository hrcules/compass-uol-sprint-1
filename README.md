# Projeto 1 (Sprint 1) - Sistema para armazenamento de dados cadastrais em JS

Avaliação da primeira sprint do Scholarship Compass UOL para formação em Inteligência Artificial para AWS.

---

## Autor
Desenvolvido por **João Matheus Alves Costa**

---

## Visão Geral

É um sistema feito para armazenar dados cadastrais colocados pelo usuário em um formulário, e por meio de uma pesquisa de e-mail, permite também consultar os dados cadastrados e os excluir.

---

## Tecnologias Usadas

- **HTML:** Estrutura do formulário e da página
- **CSS:** Estilização simples
- **JavaScript:** Lógica do funcionamento do sistema
- **LocalStorage:** Armazenamento e permanência de dados no navegador

---

## Como Executar

1. Abra o arquivo **index.html** no seu navegador.
2. Preencha os campos do formulário e clique em **Enviar**.
3. Pesquise no campo de dados armazenados, o e-mail que foi cadastrado.
4. Se quiser, exclua os dados cadastrados.

---

## Estrutura do projeto

```text
├── index.html          # Página principal com formulário
├── styles/             
│   ├── styles.css      # Arquivo principal da estilização do formulário
├── scripts/            
│   ├── main.js         # Ponto de entrada da aplicação
│   ├── factory/        # Padrão Factory 
│   │   └── UserFactory.js
│   ├── manager/        # Gerenciadores de dados
│   │   └── GerenciaCadastro.js
│   └── storageservice/ # Armazenamento
│       └── Storage.js
```