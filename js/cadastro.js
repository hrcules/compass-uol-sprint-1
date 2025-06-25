const form = document.querySelector('form');
const nomeInput = document.querySelector('#nome');
const nascimentoInput = document.querySelector('#nascimento');
const telefoneInput = document.querySelector('#telefone');
const emailInput = document.querySelector('#email');
const cadastrarBtn = document.querySelector('#cadastrar');
const esquecerBtn = document.querySelector('#esquecer');
const consultarBtn = document.querySelector('#consultar');
const listarBtn = document.querySelector('#listar');
const resultadoDiv = document.querySelector('#resultado');

// Impede recarregamento automático da página, recarregamento esse que tava me impedindo de salvar dados no localStorage.
form.addEventListener('submit', e => e.preventDefault());


cadastrarBtn.addEventListener('click', () => {
  const novoCadastro = {
    nome: nomeInput.value.trim(),
    nascimento: nascimentoInput.value,
    telefone: telefoneInput.value.trim(),
    email: emailInput.value.trim()
  };

  if (!novoCadastro.nome) {
    console.log('Nome é obrigatório para cadastro.');
    return;
  }

  let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  cadastros.push(novoCadastro);
  localStorage.setItem('cadastros', JSON.stringify(cadastros));

  console.log(`Cadastro de ${novoCadastro.nome} adicionado!`);
  verificarCadastros();

  nomeInput.value = '';
  nascimentoInput.value = '';
  telefoneInput.value = '';
  emailInput.value = '';
});




function verificarCadastros() {
  const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

  if (cadastros.length === 0) {
    console.log('Nenhum cadastro encontrado.');
    return;
  }

  console.log(`Total de cadastros: ${cadastros.length}`);
  cadastros.forEach((p, i) => {
    console.log(`\nCadastro #${i + 1}`);
    console.log(`Nome: ${p.nome}`);
    console.log(`Nascimento: ${p.nascimento}`);
    console.log(`Telefone: ${p.telefone}`);
    console.log(`Email: ${p.email}`);
  });
}

verificarCadastros();