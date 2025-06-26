//Factory (Cria um objeto de cadastro com os dados fornecidos na página HTML)
function criarCadastro(nome, data, telefone, email) {
  return { nome, data, telefone, email };
}

//Pega o cadastro no local storage e converte de string para array
//se não houver cadastro retorna um array vazio 
function getCadastros() {
  return JSON.parse(localStorage.getItem("cadastros")) || [];
}

//Define a lista de cadastros no local storage e converte de array para string
function salvarCadastros(lista) {
  localStorage.setItem("cadastros", JSON.stringify(lista));
}

// Seleciona os elementos fornecidos para interagir no JavaScript
const formulario = document.getElementById("formulario");
const consultar = document.getElementById("consultar");
const deletar = document.getElementById("deletar");
const result = document.getElementById("resultado");
const h1 = document.querySelector("h1");

// Evita que a página recarregue ao enviar o formulário
formulario.addEventListener("submit", (cadastro) => {
cadastro.preventDefault();

//Pega cada dado que foi digitado nos campos abaixo
const nome = document.getElementById("nome").value;
const data = document.getElementById("data").value;
const telefone = document.getElementById("telefone").value;
const email = document.getElementById("email").value;

 //verifica se o campo "nome" está vazio
  if (nome === "") {
    alert("Por favor, preencha o campo nome."); //Alerta o usuário para preencher o nome
    return; // Interrompe o processo
  }})
