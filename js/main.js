const form = document.querySelector('.form-cadastro');
const nomeInput = document.querySelector('#nome');           
const dataInput = document.querySelector('#dataNascimento');  
const telefoneInput = document.querySelector('#telefone');    
const emailInput = document.querySelector('#email');          
const botaoCadastrar = form.querySelector('button');          

form.addEventListener('submit', e => e.preventDefault());

// Cadastra Nome
botaoCadastrar.addEventListener('click', () => {
  localStorage.setItem('nome', nomeInput.value);

});

//Cadastra Data
botaoCadastrar.addEventListener('click', () => {
  localStorage.setItem('data_nascimento', dataInput.value);

});

//Cadastra Telefone
botaoCadastrar.addEventListener('click', () => {
  localStorage.setItem('telefone', telefoneInput.value);

});

//Cadastra Email
botaoCadastrar.addEventListener('click', () => {
  localStorage.setItem('email', emailInput.value);

});