const STORAGE_KEY = 'pessoas';

function getPessoas() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function savePessoas(pessoas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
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

function formatData(d) {
  const [ano, mes, dia] = d.split('-');
  return `${dia}/${mes}/${ano}`;
}

function formatTelefone(t) {
  const nums = t.replace(/\D/g, '');
  const ddd = nums.slice(0, 2);
  const resto = nums.slice(2);
  if (resto.length === 9) {
    return `(${ddd}) ${resto.slice(0, 5)}-${resto.slice(5)}`;
  } else {
    return `(${ddd}) ${resto.slice(0, 4)}-${resto.slice(4)}`;
  }
}

function renderLista(filtro = '') {
  const lista = document.getElementById('listaPessoas');
  lista.innerHTML = '';
  const pessoas = getPessoas().filter(p => p.nome.toLowerCase().includes(filtro));

  if (pessoas.length === 0) {
    const vazio = document.createElement('li');
    vazio.textContent = 'Nenhuma pessoa encontrada.';
    vazio.style.color = '#999';
    vazio.style.textAlign = 'center';
    lista.appendChild(vazio);
    return;
  }

  pessoas.forEach((pessoa, idx) => {
    const item = document.createElement('li');
    item.innerHTML = `
      <span class="nome-item">${pessoa.nome}</span>
      <div class="acoes">
        <button class="btn-consultar" data-index="${idx}">Consultar</button>
        <button class="btn-deletar" data-index="${idx}">Excluir</button>
      </div>
    `;
    lista.appendChild(item);
  });

  document.querySelectorAll('.btn-consultar').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = +e.currentTarget.dataset.index;
      const p = getPessoas()[idx];
      const data = formatData(p.dataNascimento);
      const tel = formatTelefone(p.telefone);
      alert(
        `Detalhes:\n\n` +
        `Nome: ${p.nome}\n` +
        `Data Nasc.: ${data}\n` +
        `Telefone: ${tel}\n` +
        `Email: ${p.email}`
      );
    });
  });

  document.querySelectorAll('.btn-deletar').forEach(btn => {
    btn.addEventListener('click', e => {
      const idx = +e.currentTarget.dataset.index;
      if (deletePessoa(idx)) {
        const filtro = document.getElementById('buscaInput').value.trim().toLowerCase();
        renderLista(filtro);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const buscaInput = document.getElementById('buscaInput');
  buscaInput.addEventListener('input', () => {
    renderLista(buscaInput.value.trim().toLowerCase());
  });
  renderLista();
});
