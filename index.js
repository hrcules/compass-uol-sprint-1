function createRegister(nome, email, dataNascimento, telefone, senha, confirmarsenha){    
    return {
        nome: nome,
        email: email,
        dataNascimento: dataNascimento,
        telefone: telefone,
        senha: senha,
        confirmarsenha: confirmarsenha,
        createIn: new Date().toISOString()
    }
    }
    
    
function register(){
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const dataNascimento =  document.getElementById("dataNascimento").value;
    const telefone = document.getElementById("telefone").value;
    const senha = document.getElementById("senha").value;
    const confirmarsenha = document.getElementById("confirmarsenha").value;

    if(senha != confirmarsenha){
        alert("Senhas não coincidem!");
        return
    }

    const newRegister = createRegister(nome, email, dataNascimento, telefone, senha);
    }


function saveRegiter(){}



    