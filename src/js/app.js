// importando as funçoes
import { criarOuvinte } from './criarOuvinte.js';
import { salvarOuvinte, buscarOuvintes, deletarOuvinte } from './salvarOuvinte.js';

const form = document.getElementById('cadastro-form');
const lista = document.getElementById('lista-cadastros');


function mostrarLista() { //mostra e atualiza lista
  lista.innerHTML = '';

  const ouvintes = buscarOuvintes();

  if (!ouvintes.length) {
    lista.innerHTML = '<li> Nenhum ouvinte cadastrado ainda. </li>';
    return;
  }

  ouvintes.forEach(ouvinte => {
    const item = document.createElement('li');
    item.textContent = `${ouvinte.nome} - ${ouvinte.email}`;

    const botao = document.createElement('button');
    botao.textContent = 'Deletar';

    botao.onclick = () => {
    if (confirm('Tem certeza que deseja deletar este ouvinte?')) {
      deletarOuvinte(ouvinte.id);
      mostrarLista();
  }
};

    item.appendChild(botao);
    lista.appendChild(item);
  });
}

form.onsubmit = (e) => {
  e.preventDefault();

  
  const nome = document.getElementById('nome').value;
  const nascimento = document.getElementById('nascimento').value;
  const telefone = document.getElementById('telefone').value;
  const email = document.getElementById('email').value;

  
  const novoOuvinte = criarOuvinte({
    nome,
    nascimento,
    telefone,
    email
  });
  salvarOuvinte(novoOuvinte);
  console.log('Ouvinte salvo:', novoOuvinte); 
  console.log('localStorage atual:', localStorage.getItem('swiftcore-ouvintes'));
  form.reset();
  
  mostrarLista();
};

  mostrarLista();
