/// FUNÇÃO CRIA UM OBJETO CRIAR CADASTRO 
function createRegister(nome, email, dataNascimento, telefone, senha, confirmarsenha){    
    return {
        nomeCompleto: nome,
        email: email,
        dataNascimento: dataNascimento,
        telefone: telefone,
        senha: senha,
        confirmarsenha: confirmarsenha,
        createIn: new Date().toISOString()
    }
    
    }
    
/// FUNÇÃO REGISTRA USUÁRIO 
let indexEdicao = null;   
function register(){
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const dataNascimento =  document.getElementById("dataNascimento").value;
    const telefone = document.getElementById("telefone").value;
    const senha = document.getElementById("senha").value;
    const confirmarsenha = document.getElementById("confirmarsenha").value;

    console.log("Valores capturados:", nome, dataNascimento, telefone, senha, confirmarsenha);

    if(senha != confirmarsenha){
        alert("Senhas não coincidem!");
        return
    }

    const cadastro = {
        nomeCompleto: nome,
        email,
        dataNascimento,
        telefone,
        senha,
        createIn: new Date().toISOString()
    };

    let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    if(indexEdicao !== null){
        cadastro.createIn = cadastros[indexEdicao].createIn;
        cadastros[indexEdicao] = cadastro;
        alert("Cadastro atualizado com sucesso");
    }else {
        cadastros.push(cadastro);
        alert("Cadastro realizado com sucesso!")
    }

    localStorage.setItem("cadastros", JSON.stringify(cadastros));
    document.querySelector("form").reset();
    mostrarTelaLista();
    exibirCadastros();
    }


///FUNÇÃO EDITAR CADASTRO
function editRegister(index){
    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
    const cadastro = cadastros[index];

    document.getElementById("nome").value = cadastro.nomeCompleto;
    document.getElementById("email").value = cadastro.email;
    document.getElementById("dataNascimento").value = cadastro.dataNascimento;
    document.getElementById("telefone").value = cadastro.telefone;
    document.getElementById("senha").value = cadastro.senha;
    document.getElementById("confirmarsenha").value = cadastro.confirmarsenha;

    indexEdicao = index;
    mostrarTelaCadastro();
}


///FUNÇÃO DELETAR CADASTRO
function deleteRegister(index){
    if(confirm("Tem certeza que excluir este cadastro ?")){
        let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

        cadastros.splice(index, 1);
        localStorage.setItem("cadastros", JSON.stringify(cadastros));

        exibirCadastros();
    }
}
///FUNÇÃO EXIBIR CADASTRO
function exibirCadastros() {
    const listaContainer = document.getElementById("lista-cadastros");
    listaContainer.innerHTML = "";

    const cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];

    if (cadastros.length === 0) {
        listaContainer.innerHTML = "<p>Nenhum cadastro encontrado.</p>";
        return;
    }

    cadastros.forEach((cadastro, index) => {
        const item = document.createElement("div");
        item.className = "cadastro-item";

        const info = document.createElement("div");
        info.className = "info-cadastro"

        const nome = document.createElement("p");
        nome.innerHTML = `<strong>Nome:</strong> ${cadastro.nomeCompleto}`;

        const email = document.createElement("p");
        email.innerHTML = `<strong>Email:</strong> ${cadastro.email}`;

        const nascimento = document.createElement("p");
        nascimento.innerHTML = `<strong>Data de Nascimento:</strong> ${cadastro.dataNascimento}`;

        const telefone = document.createElement("p");
        telefone.innerHTML = `<strong>Telefone:</strong> ${cadastro.telefone}`;

        info.append(nome, email, nascimento, telefone);

        const acoes = document.createElement("div");
        acoes.className = "acoes-cadastro";

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.className = "btn-editar";
        btnEditar.onclick = () => editRegister(index);

        const btnDeletar = document.createElement("button");
        btnDeletar.textContent = "Deletar";
        btnDeletar.className = "btn-deletar";
        btnDeletar.onclick = () => deleteRegister(index);

        acoes.appendChild(btnEditar);
        acoes.appendChild(btnDeletar);

        item.appendChild(info);
        item.appendChild(acoes);

        listaContainer.appendChild(item);

    });
}


///FUNÇÃO EXIBIR TELA DE CADASTRO
function mostrarTelaCadastro() {
    document.getElementById("telaCadastro").style.display = "block";
    document.getElementById("telaLista").style.display = "none";
}

///FUNÇÃO MOSTRAR LISTA DE CADASTROS
function mostrarTelaLista() {
    document.getElementById("telaCadastro").style.display = "none";
    document.getElementById("telaLista").style.display = "block";
    exibirCadastros(); 
}


    