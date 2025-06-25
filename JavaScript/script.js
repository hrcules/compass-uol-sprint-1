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

const mensagemSucesso = elemento('mensagemSucesso');

function salvarLocalStorage(pessoas) {
    localStorage.setItem('cadastros', JSON.stringify(pessoas));
}

function lerLocalStorage() {
    const dados = localStorage.getItem('cadastros');
    return dados ? JSON.parse(dados) : [];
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
                <strong>Email:</strong> ${p.email}<br>
                <button class="btn-excluir" data-id="${p.id}">Excluir</button>
            `;
            listaCadastro.appendChild(li);
        });

    adicionarEventosDeExclusao();
}

function exibirMensagem() {
    mensagemSucesso.style.display = 'block';
    setTimeout(() => {
        mensagemSucesso.style.display = 'none';
    }, 10000);
}

function adicionarEventosDeExclusao() {
    const botoes = document.querySelectorAll('.btn-excluir');
    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            const id = botao.getAttribute('data-id');
            excluirPessoa(Number(id));
        });
    });
}

function excluirPessoa(id) {
    const pessoas = lerLocalStorage();
    const novasPessoas = pessoas.filter(p => p.id !== id);
    salvarLocalStorage(novasPessoas);
    atualizarLista(inputPesquisa.value);
}

formCadastro.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = inputNome.value.trim();
    const dataNascimento = inputDataNascimento.value;
    const telefone = inputTelefone.value.trim();
    const email = inputEmail.value.trim();

    if (!nome || !dataNascimento || !telefone || !email) return;

    const novaPessoa = criarPessoa(nome, dataNascimento, telefone, email);
    const pessoas = lerLocalStorage();
    pessoas.push(novaPessoa);
    salvarLocalStorage(pessoas);

    formCadastro.reset();
    atualizarLista();
    exibirMensagem();

});

inputPesquisa.addEventListener('input', () => {
  atualizarLista(inputPesquisa.value);
});

document.addEventListener('DOMContentLoaded', () => {
  atualizarLista();

const pessoas = lerLocalStorage();
  console.log("Dados carregados:", pessoas);
});
