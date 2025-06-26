// Importa as funções criadas nos outros arquivos
import { criarOuvinte } from './criarOuvinte.js';
import { salvarOuvinte, buscarOuvintes, deletarOuvinte } from './salvarOuvinte.js';

// Conecta com o formulário e a lista no HTML
const form = document.getElementById('cadastro-form');
const lista = document.getElementById('lista-cadastros');

// Essa função exibe todos os ouvintes cadastrados na tela
function renderizarLista() {
  lista.innerHTML = ''; // limpa a lista antes de mostrar

  const ouvintes = buscarOuvintes(); // busca todos os ouvintes salvos

  // Se ainda não há nenhum ouvinte, mostra "nenhum ouvinte cadastrado ainda"
  if (ouvintes.length === 0) {
    const vazio = document.createElement('li');
    vazio.textContent = 'Nenhum ouvinte cadastrado ainda.';
    lista.appendChild(vazio);
    return;
  }

  // Para cada ouvinte, cria um item visual na lista
  ouvintes.forEach(ouvinte => {
    const item = document.createElement('li');
    item.textContent = `${ouvinte.nome} - ${ouvinte.email}`;

    const botao = document.createElement('button');
    botao.textContent = 'Deletar';

    // Ao clicar no botão, remove o ouvinte e atualiza a tela
    botao.onclick = () => {
      deletarOuvinte(ouvinte.id);
      renderizarLista();
    };

    item.appendChild(botao);
    lista.appendChild(item);
  });
}

// Ao enviar o formulário
form.addEventListener('submit', (event) => {
  event.preventDefault(); // impede que a página recarregue

  // Captura os dados preenchidos
  const nome = document.getElementById('nome').value;
  const nascimento = document.getElementById('nascimento').value;
  const telefone = document.getElementById('telefone').value;
  const email = document.getElementById('email').value;

  // Cria o objeto do ouvinte com os dados capturados
  const novoOuvinte = criarOuvinte({
    nome,
    nascimento,
    telefone,
    email
  });

  // Exibe no console para debug
  console.log('Ouvinte cadastrado:', novoOuvinte);

  // Salva o ouvinte no localStorage
  salvarOuvinte(novoOuvinte);

  // Limpa o formulário
  form.reset();

  // Atualiza a lista de ouvintes na tela
  renderizarLista();
});

// Quando a página carrega, mostra os ouvintes existentes
renderizarLista();
