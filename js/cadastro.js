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

esquecerBtn.addEventListener('click', () => {
  const nomeRemover = prompt('Digite o nome do usuário que deseja esquecer:');
  if (!nomeRemover) {
    console.log('Operação cancelada ou nome inválido.');
    return;
  }

  const nomeRemoverTrim = nomeRemover.trim().toLowerCase(); 
  let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  const novosCadastros = cadastros.filter(p => p.nome.toLowerCase() !== nomeRemoverTrim);

  if (novosCadastros.length === cadastros.length) {
    console.log(`Nenhum cadastro com o nome "${nomeRemoverTrim}" foi encontrado.`);
  } else {
    localStorage.setItem('cadastros', JSON.stringify(novosCadastros));
    console.log(`Cadastro com o nome "${nomeRemoverTrim}" foi esquecdio`);
  }

  verificarCadastros();
});

consultarBtn.addEventListener('click', () => {
  const nomeBuscar = prompt('Digite o nome do usuário que deseja consultar:');
  if (!nomeBuscar) {
    console.log('Operação cancelada ou nome inválido.');
    return;
  }

  const nomeBuscarTrim = nomeBuscar.trim().toLowerCase();
  const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  const encontrados = cadastros.filter(p => p.nome.toLowerCase().includes(nomeBuscarTrim)); 

  resultadoDiv.innerHTML = '';

  if (encontrados.length === 0) {
    resultadoDiv.innerHTML = `<p>Nenhum cadastro encontrado para o nome "${nomeBuscarTrim}".</p>`;
    return;
  }

  let html = `<p><strong>Encontrados ${encontrados.length} cadastro(s) para "${nomeBuscarTrim}":</strong></p><hr>`;
  encontrados.forEach((p, i) => {
    html += `
      <p><strong>Cadastro #${i + 1}</strong><br>
      Nome: ${p.nome}<br>
      Nascimento: ${p.nascimento}<br>
      Telefone: ${p.telefone}<br>
      Email: ${p.email}</p><hr>
    `;
  });

  resultadoDiv.innerHTML = html;
});

listarBtn.addEventListener('click', () => {
  const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

  if (cadastros.length === 0) {
    resultadoDiv.innerHTML = '<p>Nenhum cadastro encontrado.</p>';
    return;
  }

  let html = `<p><strong>Total de cadastros:</strong> ${cadastros.length}</p><hr>`;
  cadastros.forEach((p, i) => {
    html += `
      <p><strong>Cadastro #${i + 1}</strong><br>
      Nome: ${p.nome}<br>
      Nascimento: ${p.nascimento}<br>
      Telefone: ${p.telefone}<br>
      Email: ${p.email}</p><hr>
    `;
  });

  resultadoDiv.innerHTML = html;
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