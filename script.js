
//Factory (Cria um objeto de cadastro com os dados fornecidos na página HTML)
function criarCadastro(nome, data, telefone, email) {
  return { nome, data, telefone, email };
}

//Pega o cadastro no local storage e converte de string para array
//se não houver cadastro retorna um array vazio 
function getCadastros() {
  return JSON.parse(localStorage.getItem("cadastros")) || [];
}

//Salva a lista de cadastros no local storage e converte de array para string
function setCadastros(lista) {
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
  alert("Por favor, preencha o campo nome."); //Alerta o usuário para preencher corretamente
  return; // Interrompe o processo
  }

// Expressão regular(Regex) para validar e-mails
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//Mostra alerta caso o usuário insira errado
if (!emailRegex.test(email)) {
  alert("Digite um email válido.");
  return;
}

// Expressão regular(Regex) para validar telefone
const telefoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
// Mostra alerta caso o usário digite o telefone de forma errada
if (!telefoneRegex.test(telefone)) {
  alert("Digite um telefone válido com DDD. Ex: (11) 91234-5678");
  return;
}

//Cria um novo cadastro com os dados fornecidos e pega esse cadastro
const novoCadastro = criarCadastro(nome, data, telefone, email);
const cadastros = getCadastros();

//Adiciona o novo cadastro na lista e salva a lista pelo Set
cadastros.push(novoCadastro);
setCadastros(cadastros);

//Reseta o formulário
formulario.reset();
});

//Mostra os dados dados cadastrados na tela
consultar.addEventListener("click", atualizarVisual);

//Apaga os itens 
deletar.addEventListener("click", () => {
  localStorage.removeItem("cadastros");
  atualizarVisual();
});


function atualizarVisual() {
  // Busca todos os cadastros salvos
  const cadastros = getCadastros();
  //Limpa o resuktado 
  result.innerHTML = "";
 
  //Se tiver pelo menos 1 cadastro, pega o último da lista
  if (cadastros.length > 0) {
    const ultimo = cadastros[cadastros.length - 1];
    //Cumprimenta a pessoa
    h1.textContent = `Olá, ${ultimo.nome}!`;
    //Pega cada cadastro e lista todos
    cadastros.forEach((cad, index) => {
    //Cria um paragrafo/linha com todos os elementos informados
    const p = document.createElement("p");
    p.textContent = `Nome: ${cad.nome} | Nascimento: ${cad.data}Telefone: ${cad.telefone} | Email: ${cad.email}`;

    //Cria um botão de excluir, para o usuário pode excluir só o que ele quiser
    const btn = document.createElement("button");
    btn.textContent = "Excluir";
    //Ao clicar remove o cadstro pelo índice e salva a lista atualizada
    btn.onclick = () => {
      cadastros.splice(index, 1);
      setCadastros(cadastros);
      atualizarVisual();
    };

      //Adiciona o botão de exclusão na linha que aparece todos os cadastros e adiciona o resultado completo
    p.appendChild(btn);
    result.appendChild(p);
    });
  } 
}
