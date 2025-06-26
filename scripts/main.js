import { GerenciaCadastro } from "./manager/GerenciaCadastro.js";
import { UserFactory } from "./factory/UserFactory.js";

// exibir os dados do usuario na tela
function exibirUsuario(user){
  const divDados = document.getElementById('exibirDados')
   if (user && typeof user.getInfo === 'function') {
        divDados.innerHTML = user.getInfo();
    } else {
        divDados.innerHTML = '<p>Nenhum usuário encontrado ou dados inválidos.</p>';
    }
}


// inicia a aplicação ao carregar a página
document.addEventListener('DOMContentLoaded', function(){
  // cadastro no formulario
  document.getElementById('formulario').addEventListener('submit', function(e) {
  e.preventDefault()
  
  const nome = document.querySelector('#nome').value
  const email = document.querySelector('#email').value
  const telefone = document.querySelector('#telefone').value
  const nasc = document.querySelector('#nasc').value
  
  const user = UserFactory.criar(nome, email, telefone, nasc)
  GerenciaCadastro.salvar(user)

  
  console.log('Dados salvos')
  this.reset()
})
// buscando por email
  document.getElementById('btBuscar').addEventListener('click', function(){
    const email = document.getElementById('buscaEmail').value
    exibirUsuario(GerenciaCadastro.buscarPorEmail(email))
  })

  // excluir
  document.getElementById('btExcluir').addEventListener('click', function(){
    const email = document.getElementById('buscaEmail').value
    if (email && confirm('Tem certeza que quer excluir esse cadastro?')){
      if (GerenciaCadastro.excluirPorEmail(email)){
        alert('Cadastro Excluído')
      }
    }
  })


})

