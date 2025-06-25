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
        <strong>Email:</strong> ${p.email}
      `;
      listaCadastro.appendChild(li);
    });
}

formCadastro.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = inputNome.value;
  const dataNascimento = inputDataNascimento.value;
  const telefone = inputTelefone.value;
  const email = inputEmail.value;

  const novaPessoa = criarPessoa(nome, dataNascimento, telefone, email);
  const pessoas = lerLocalStorage();
  pessoas.push(novaPessoa);
  salvarLocalStorage(pessoas);

  formCadastro.reset();
  atualizarLista();
});

inputPesquisa.addEventListener('input', () => {
  atualizarLista(inputPesquisa.value);
});

document.addEventListener('DOMContentLoaded', () => {
  atualizarLista();
});
