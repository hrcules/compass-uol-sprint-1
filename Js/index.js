function criarUsuario(nome, email, telefone, dataNasc){
     return {
        id: Date.now(),
        nome: nome,
        email: email,
        telefone: telefone,
        dataNasc: dataNasc
    };
}


function dadosUsuario(){
    const nomeUsuario = document.getElementById("nameUsuario").value.trim();
    const emailUsuario = document.getElementById("email").value.trim();
    const telefoneUsuario = document.getElementById("phone").value.trim();
    const dataNasc = document.getElementById("date").value.trim();

    const mensagensErro = validarCamposUsuario(nomeUsuario, emailUsuario, telefoneUsuario);

    const divErro = document.getElementById("mensagensErro");
    if (mensagensErro.length > 0) {
        divErro.innerHTML = mensagensErro.join("<br>");
        return; 
    }

    divErro.innerHTML = "";

    const usuario = criarUsuario(nomeUsuario, emailUsuario, telefoneUsuario, dataNasc);

    salvarLocalStorage(usuario);
    exibirUsuarios();  

    document.getElementById("formUser").reset();
   console.log(`User: ${nomeUsuario}, ${emailUsuario}, ${telefoneUsuario}, ${dataNasc}`);
    
}

function validarCamposUsuario(nome, email, telefone) {
    const mensagens = [];

    const regexNome = /^[A-ZÀ-Ÿ][a-zà-ÿ]+(?: [A-ZÀ-Ÿ][a-zà-ÿ]+)+$/;
    const regexEmail = /^[\w\.-]+@[a-zA-Z\d-]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/;
    const regexTelefone = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

    if (!regexNome.test(nome)) {
        mensagens.push("Nome inválido. Use seu nome e sobrenome com as iniciais maiúsculas.");
    }
    if (!regexEmail.test(email)) {
        mensagens.push("E-mail inválido.");
    }
    if (!regexTelefone.test(telefone)) {
        mensagens.push("Telefone inválido. Ex: (83) 91234-5678");
    }

    return mensagens;
}
document.getElementById("btnSalvar").addEventListener("click", dadosUsuario);



function salvarLocalStorage(usuario){

    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuariosSalvos.push(usuario);

    localStorage.setItem("usuarios", JSON.stringify(usuariosSalvos));
}



function exibirUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const container = document.getElementById("exibirUsuario");

    container.innerHTML = "";

    usuarios.forEach((usuario) => {
        container.innerHTML += `
            <div class="userInline">
                <strong>Nome:</strong> ${usuario.nome}
                <span class="separator">|</span>
                <strong>Email:</strong> ${usuario.email}
                <span class="separator">|</span>
                <strong>Telefone:</strong> ${usuario.telefone}
                <span class="separator">|</span>
                <strong>Nascimento:</strong> ${usuario.dataNasc}
                <button onclick="deletarUsuario(${usuario.id})" class="btn-config">🗑️</button>
            </div>
        `;
    });
}
window.onload = exibirUsuarios;



function deletarUsuario(id){
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuarios = usuarios.filter(usuario => usuario.id !== id);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    exibirUsuarios();
}

function pesquisarUsuarios(){
    const termo = document.getElementById("searchInput").value.toLowerCase();
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const container = document.getElementById("exibirUsuario");

    container.innerHTML = "";

    const usuariosFiltrados = usuarios.filter(usuarios => {
        return(
            usuarios.nome.toLowerCase().includes(termo) ||
            usuarios.email.toLowerCase().includes(termo) ||
            usuarios.telefone.toLowerCase().includes(termo) ||
            usuarios.dataNasc.includes(termo)
        );
    });

    if(usuariosFiltrados.length ===0){
        container.innerHTML = "<p>Nenhum usuário encontrado.</p>";
        return;
    }

     usuariosFiltrados.forEach((usuario) => {
        container.innerHTML += `
            <div class="userInline">
                <strong>Nome:</strong> ${usuario.nome}
                <span class="separator">|</span>
                <strong>Email:</strong> ${usuario.email}
                <span class="separator">|</span>
                <strong>Telefone:</strong> ${usuario.telefone}
                <span class="separator">|</span>
                <strong>Nascimento:</strong> ${usuario.dataNasc}
                <button onclick="deletarUsuario(${usuario.id})" class="btn-config">🗑️</button>
            </div>
        `;
    });
}

