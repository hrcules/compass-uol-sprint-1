function register(){    
    let login = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        dataNascimento: document.getElementById("dataNascimento").value,
        telefone: document.getElementById("telefone").value,
        senha: document.getElementById("senha").value,
        confirmarsenha: document.getElementById("confirmarsenha").value
    }
    console.log(login)
    
}
