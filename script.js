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
function salvaeCadastros(lista) {
  localStorage.setItem("cadastros", JSON.stringify(lista));
}

// Seleciona os elementos fornecidos para interagir no JavaScript
const formulario = document.getElementById("formulario");
const consultar = document.getElementById("consultar");
const deletar = document.getElementById("deletar");
const result = document.getElementById("resultado");
const h1 = document.querySelector("h1");


