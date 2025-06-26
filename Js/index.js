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
    const nomeUsuario = document.getElementById("nameUsuario").value;
    const emailUsuario = document.getElementById("email").value;
    const telefoneUsuario = document.getElementById("phone").value;
    const dataNasc = document.getElementById("date").value;

    const usuario = criarUsuario(nomeUsuario, emailUsuario, telefoneUsuario, dataNasc);

    salvarLocalStorage(usuario);
    exibirUsuarios();  

    document.getElementById("formUser").reset();
   console.log(`User: ${nomeUsuario}, ${emailUsuario}, ${telefoneUsuario}, ${dataNasc}`);
    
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

