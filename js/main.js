class CadastroUsuario {
  constructor(nome, dataNascimento, telefone, email) {
    this.nome = nome;
    this.dataNascimento = dataNascimento;
    this.telefone = telefone;
    this.email = email;
  }
}

function buscarUsuario(termo) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const termoLower = termo.trim().toLowerCase();

  return usuarios.find(usuario =>
    usuario.email.toLowerCase() === termoLower
  );
}

const form = document.querySelector('.form-cadastro');
const nomeInput = document.querySelector('#nome');           
const dataInput = document.querySelector('#dataNascimento');  
const telefoneInput = document.querySelector('#telefone');    
const emailInput = document.querySelector('#email');          
const botaoCadastrar = form.querySelector('button');
const botaoConsultar = document.querySelector("#btn-consultar");
const inputConsulta = document.querySelector("#input-consulta");
const resultadoConsulta = document.querySelector("#resultado-consulta");
const inputDeletar = document.querySelector("#input-deletar");
const botaoDeletar = document.querySelector("#btn-deletar");
const resultadoDelecao = document.querySelector("#resultado-delecao");

//Cadastrar Dados
form.addEventListener('submit', e => {
  e.preventDefault();

  const novoUsuario = new CadastroUsuario(
    nomeInput.value,
    dataInput.value,
    telefoneInput.value,
    emailInput.value
  );

  const usuariosExistentes = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuariosExistentes.push(novoUsuario);

  localStorage.setItem("usuarios", JSON.stringify(usuariosExistentes));
  form.reset();
});

// Consultar dados do LocalStorage
botaoConsultar.addEventListener("click", () => {
  const termo = inputConsulta.value;
  const usuarioEncontrado = buscarUsuario(termo);

  if (usuarioEncontrado) {
    resultadoConsulta.innerHTML = `
      <h3>Usuário Encontrado:</h3>
      <p><strong>Nome:</strong> ${usuarioEncontrado.nome}</p>
      <p><strong>Data de Nascimento:</strong> ${usuarioEncontrado.dataNascimento}</p>
      <p><strong>Telefone:</strong> ${usuarioEncontrado.telefone}</p>
      <p><strong>Email:</strong> ${usuarioEncontrado.email}</p>
    `;
  } else {
    resultadoConsulta.innerHTML = "<p>Nenhum usuário encontrado com esse nome ou email.</p>";
  }
});

// Deletar Usuário
botaoDeletar.addEventListener("click", () => {
  const termo = inputDeletar.value;
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = buscarUsuario(termo);

  if (!usuario) {
    resultadoDelecao.innerHTML = "<p>Nenhum usuário encontrado com esse email.</p>";
    return;
  }

  const confirmacao = confirm(`Deseja realmente deletar o usuário ${usuario.nome}?`);
  if (!confirmacao) return;

  const usuariosAtualizados = usuarios.filter(u =>
  u.email.toLowerCase() !== usuario.email.toLowerCase()
  );

  localStorage.setItem("usuarios", JSON.stringify(usuariosAtualizados));

  resultadoDelecao.innerHTML = `<p>Usuário <strong>${usuario.nome}</strong> foi removido com sucesso.</p>`;
});
