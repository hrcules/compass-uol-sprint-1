function elemento(id) {
    return document.getElementById(id);
}

const formCadastro = elemento('cadastroForm');
const listaCadastro = elemento('listaCadastro');
const inputPesquisa = elemento('pesquisa');

const inputNome = elemento('nome');
const inputDataNascimento = elemento('dataNascimento');
const inputTelefone = elemento('telefone');
const inputEmail = elemento('email');

const modalExcluir = elemento("modalExcluir");
const confirmarExclusao = elemento("confirmarExclusao");
const cancelarExclusao = elemento("cancelarExclusao");

let idParaExcluir = null;

const mensagemSucesso = elemento('mensagemSucesso');

function salvarLocalStorage(pessoas) {
    localStorage.setItem('cadastros', JSON.stringify(pessoas));
}

function lerLocalStorage() {
    const dados = localStorage.getItem('cadastros');
    return dados ? JSON.parse(dados) : [];
}

function formatarData(dataISO) {
    const partes = dataISO.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function exibirMensagem(texto = 'Operação realizada com sucesso!') {
    mensagemSucesso.textContent = texto;
    mensagemSucesso.style.display = 'block';
    setTimeout(() => {
        mensagemSucesso.style.display = 'none';
    }, 3000);
}

function atualizarLista(filtro = '') {
    const pessoas = lerLocalStorage();
    listaCadastro.innerHTML = '';

    pessoas
        .filter(p => p.nome.toLowerCase().includes(filtro.toLowerCase()))
        .forEach(p => {
            const li = document.createElement('li');
            li.innerHTML = `
                <strong>Nome:</strong> ${p.nome}<br>
                <strong>Nascimento:</strong> ${p.dataNascimento}<br>
                <strong>Telefone:</strong> ${p.telefone}<br>
                <strong>E-mail:</strong> ${p.email}<br>
                <button class="btn-excluir" data-id="${p.id}">
                <span>Excluir</span>
                <img src="Images/lixeira.png" alt="Ícone excluir" class="icone-excluir">
                </button>
            `;
            listaCadastro.appendChild(li);
        });

    adicionarEventosDeExclusao();
}

function cadastrarPessoa(nome, dataNascimento, telefone, email) {
    try{
        const novaPessoa = criarPessoa(nome, dataNascimento, telefone, email);
        const pessoas = lerLocalStorage();
        pessoas.push(novaPessoa);
        salvarLocalStorage(pessoas);
    
        formCadastro.reset();
        atualizarLista();
        exibirMensagem("Pessoa cadastrada com sucesso!");
        
    } catch (erro) {
        console.error("Erro ao criar pessoa:", erro.message);
        exibirMensagem("Erro ao cadastrar: " + erro.message);
    }
}

function excluirPessoa(id) {
    const pessoas = lerLocalStorage();
    const novasPessoas = pessoas.filter(p => p.id !== id);
    salvarLocalStorage(novasPessoas);
    atualizarLista(inputPesquisa.value);
}

function adicionarEventosDeExclusao() {
    const botoes = document.querySelectorAll('.btn-excluir');
    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            idParaExcluir = Number(botao.getAttribute('data-id'));
            modalExcluir.style.display = 'flex';
        });
    });
}

confirmarExclusao.addEventListener('click', () => {
    if (idParaExcluir !== null) {
        const pessoas = lerLocalStorage();
        const novasPessoas = pessoas.filter(p => p.id !== idParaExcluir);
        salvarLocalStorage(novasPessoas);
        atualizarLista(inputPesquisa.value);
        modalExcluir.style.display = 'none';
        idParaExcluir = null;
        exibirMensagem("Cadastro excluído com sucesso!");
    }
});

cancelarExclusao.addEventListener('click', () => {
    modalExcluir.style.display = 'none';
    idParaExcluir = null;
});

formCadastro.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = inputNome.value.trim();
    const dataNascimento = inputDataNascimento.value;
    const telefone = inputTelefone.value.trim();
    const email = inputEmail.value.trim();

    if (!nome || !dataNascimento || !telefone || !email) return;

    elemento("dadosConfirmacao").innerHTML = `
        <strong>Nome Completo:</strong> ${nome}<br>
        <strong>Data de Nascimento:</strong> ${formatarData(dataNascimento)}
        <strong>Telefone:</strong> ${telefone}<br>
        <strong>E-mail:</strong> ${email}<br>
    `;

    elemento("modalConfirmacao").style.display = "flex";

    elemento("editarCadastro").onclick = function () {
        elemento("modalConfirmacao").style.display = "none";
    };

    elemento("confirmarCadastro").onclick = function () {
        elemento("modalConfirmacao").style.display = "none";

        cadastrarPessoa(nome, dataNascimento, telefone, email);
    };
});

inputPesquisa.addEventListener('input', () => {
    atualizarLista(inputPesquisa.value);
});

document.addEventListener('DOMContentLoaded', () => {
    atualizarLista();

    const pessoas = lerLocalStorage();
    console.log("Dados carregados:", pessoas);
});
