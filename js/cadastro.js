const STORAGE_KEY = 'pessoas';

function getPessoas() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function savePessoas(pessoas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
}

function createPessoa(pessoa) {
  const pessoas = getPessoas();
  pessoas.push(pessoa);
  savePessoas(pessoas);
}

function readPessoa(index) {
  const pessoas = getPessoas();
  return pessoas[index] ?? null;
}

function deletePessoa(index) {
  const pessoas = getPessoas();
  if (index >= 0 && index < pessoas.length) {
    pessoas.splice(index, 1);
    savePessoas(pessoas);
    return true;
  }
  return false;
}

const telefoneInput = document.getElementById('telefone');
telefoneInput.addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  if (v.length > 2) {
    const ddd = v.slice(0, 2);
    const parte1 = v.slice(2, 7);
    const parte2 = v.slice(7);
    e.target.value = `(${ddd}) ${parte1}${parte2 ? '-' + parte2 : ''}`;
  } else if (v.length > 0) {
    e.target.value = `(${v}`;
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('cadastroForm');
  const msg = document.getElementById('mensagem-sucesso');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const dataNascimento = document.getElementById('dataNascimento').value;
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!nome || !dataNascimento || !telefone || !email) {
      alert('Preencha todos os campos corretamente.');
      return;
    }

    const novaPessoa = criarPessoa(nome, dataNascimento, telefone, email);
createPessoa(novaPessoa);


    msg.style.display = 'block';
    setTimeout(() => {
      msg.style.display = 'none';
    }, 3000);

    form.reset();
  });
});
