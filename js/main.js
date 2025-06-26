import { CadastroFactory } from './models/cadastroFactory.js';

function buscarUsuario(termo) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const termoLower = termo.trim().toLowerCase();

  return usuarios.find(usuario =>
    usuario.email.toLowerCase() === termoLower
  );
}

function criarParagrafoRotulado(rotulo, valor) {
  const p = document.createElement("p");
  p.innerHTML = `<strong>${rotulo}:</strong> ${valor}`;
  return p;
}

const form = document.querySelector('.form-cadastro');
const nomeInput = document.querySelector('#nome');
const dataInput = document.querySelector('#dataNascimento');
const telefoneInput = document.querySelector('#telefone');
const emailInput = document.querySelector('#email');
const botaoConsultar = document.querySelector("#btn-consultar");
const inputConsulta = document.querySelector("#input-consulta");
const resultadoConsulta = document.querySelector("#resultado-consulta");
const inputDeletar = document.querySelector("#input-deletar");
const botaoDeletar = document.querySelector("#btn-deletar");
const resultadoDelecao = document.querySelector("#resultado-delecao");

// Cadastrar Dados
form.addEventListener('submit', e => {
  e.preventDefault();

  const novoUsuario = CadastroFactory("usuario", {
    nome: nomeInput.value,
    dataNascimento: dataInput.value,
    telefone: telefoneInput.value,
    email: emailInput.value
  });

  const usuariosExistentes = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuariosExistentes.push(novoUsuario);

  localStorage.setItem("usuarios", JSON.stringify(usuariosExistentes));
  form.reset();
});

// Consultar dados
botaoConsultar.addEventListener("click", () => {
  resultadoConsulta.innerHTML = "";
  const termo = inputConsulta.value;
  const usuarioEncontrado = buscarUsuario(termo);

  if (usuarioEncontrado) {
    const titulo = document.createElement("h3");
    titulo.textContent = "Usuário Encontrado:";
    resultadoConsulta.appendChild(titulo);

    resultadoConsulta.appendChild(criarParagrafoRotulado("Nome", usuarioEncontrado.nome));
    resultadoConsulta.appendChild(criarParagrafoRotulado("Data de Nascimento", usuarioEncontrado.dataNascimento));
    resultadoConsulta.appendChild(criarParagrafoRotulado("Telefone", usuarioEncontrado.telefone));
    resultadoConsulta.appendChild(criarParagrafoRotulado("Email", usuarioEncontrado.email));
  } else {
    resultadoConsulta.textContent = "Nenhum usuário encontrado com esse nome ou email.";
  }
});

// Deletar usuário
botaoDeletar.addEventListener("click", () => {
  resultadoDelecao.innerHTML = "";
  const termo = inputDeletar.value;
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = buscarUsuario(termo);

  if (usuario === null || usuario === undefined) {
    resultadoDelecao.textContent = "Nenhum usuário encontrado com esse email.";
    return;
  }

  const confirmacao = confirm(`Deseja realmente deletar o usuário ${usuario.nome}?`);
  if (confirmacao === false) {
    return;
  }

  const usuariosAtualizados = usuarios.filter(u =>
    u.email.toLowerCase() !== usuario.email.toLowerCase()
  );

  localStorage.setItem("usuarios", JSON.stringify(usuariosAtualizados));

  const msg = document.createElement("p");
  msg.innerHTML = `Usuário <strong>${usuario.nome}</strong> foi removido com sucesso.`;
  resultadoDelecao.appendChild(msg);
});