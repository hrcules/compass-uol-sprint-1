class Usuario {
  constructor(nome, dataNascimento, telefone, email) {
    this.nome = nome;
    this.dataNascimento = dataNascimento;
    this.telefone = telefone;
    this.email = email;
  }
}

const form = document.querySelector('.form-cadastro');
const nomeInput = document.querySelector('#nome');           
const dataInput = document.querySelector('#dataNascimento');  
const telefoneInput = document.querySelector('#telefone');    
const emailInput = document.querySelector('#email');          
const botaoCadastrar = form.querySelector('button');

//Evita que o objeto novoUsuario seja criado assim que o script carrega
form.addEventListener('submit', e => {
  e.preventDefault();

  const novoUsuario = new Usuario(
    nomeInput.value,
    dataInput.value,
    telefoneInput.value,
    emailInput.value
  );

  //Converte a string em um array de objetos e depois pega os usuarios do localStorage ou cria um array vazio se for o primeiro
  const usuariosExistentes = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuariosExistentes.push(novoUsuario);

  //Insiro os dados no formato de array para que não substitua o anterior
  localStorage.setItem("usuarios", JSON.stringify(usuariosExistentes));
  form.reset();
});