document.getElementById('formulario').addEventListener('submit', function(e) {
  e.preventDefault()
  
  const nome = document.querySelector('#nome').value
  const email = document.querySelector('#email').value
  const telefone = document.querySelector('#telefone').value
  const nasc = document.querySelector('#nasc').value
  
  // salva no LocalStorage
  localStorage.setItem('nomeUsuario', nome)
  localStorage.setItem('emailUsuario', email)
  localStorage.setItem('telUsuario', telefone)
  localStorage.setItem('nascUsuario', nasc)

  console.log({nome: localStorage.getItem('nomeUsuario'),
            email: localStorage.getItem('emailUsuario')})
  
  console.log('Dados salvos com sucesso!')
});