# Sistema de Cadastro de Pessoas

## Descrição

Este projeto é um sistema simples de cadastro e gerenciamento de informações de pessoas, desenvolvido utilizando HTML, CSS e JavaScript. Os dados são armazenados localmente no navegador por meio da API do `localStorage`, o que dispensa a necessidade de um back-end.

## Funcionalidades

- **Cadastro de nova pessoa**: Permite adicionar nome, e-mail, telefone e data de nascimento.  
- **Edição de registros**: Possibilidade de editar os dados de uma pessoa já cadastrada.  
- **Exclusão individual**: Remoção de um registro específico.  
- **Exclusão em massa**: Botão para limpar todos os registros de uma vez.  
- **Validação de e-mail**: Verifica se o formato do e-mail é válido antes de salvar.  
- **Feedback visual**: Mensagens de sucesso ou erro exibidas para o usuário.  
- **Máscara de telefone**: Formatação automática enquanto o usuário digita.  
- **Cálculo de idade**: Exibição da idade atual baseada na data de nascimento.  
- **Contagem de registros**: Mostra o total de pessoas cadastradas.

## Tecnologias Utilizadas

- **HTML5**  
- **CSS3** (com Google Fonts e Font Awesome)  
- **JavaScript (ES6)**

## Como Usar

1. Clone ou faça o download deste repositório.  
2. Abra o arquivo `index.html` em seu navegador de preferência.  
3. Preencha o formulário à esquerda para cadastrar novas pessoas.  
4. Visualize, edite ou exclua registros na listagem à direita.

> **Observação:** Os dados são salvos no `localStorage` do navegador. Se você limpar o histórico ou usar outro navegador/aparelho, os registros não serão preservados.

## Personalização

- **Estilo:** Edite `style.css` para modificar cores, fontes e layout.  
- **Ícones e fontes:** O projeto utiliza Font Awesome e Google Fonts. Você pode trocar ou remover conforme desejar.  
- **Limite de nascimento:** A data máxima permitida para a data de nascimento é a data atual, configurada automaticamente por JavaScript.


