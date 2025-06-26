// Fábrica de objetos Pet
const petFactory = {
  criarPet(nomePet, idadePet) {
    return { nomePet, idadePet };
  }
};

// Fábrica de objetos Dono
const donoFactory = {
  criarDono(nomeDono, dataDeNascimento, emailDono, telefone) {
    return { nomeDono, dataDeNascimento, emailDono, telefone };
  }
};

// Classe responsável por cadastrar, listar e salvar dados no localStorage
class Cadastro {
  constructor() {
    // Carrega os dados salvos no localStorage ao iniciar
    this.pets = this.carregarDoStorage("pets");
    this.donos = this.carregarDoStorage("donos");
  }

  // Adiciona um novo pet e salva no localStorage
  adicionarPet(nomePet, idadePet) {
    const pet = petFactory.criarPet(nomePet, idadePet);
    this.pets.push(pet);
    this.salvarNoStorage("pets", this.pets);
    alert("Cadastrado com sucesso!");
  }

  // Adiciona um novo dono e salva no localStorage
  adicionarDono(nomeDono, dataDeNascimento, emailDono, telefone) {
    const dono = donoFactory.criarDono(nomeDono, dataDeNascimento, emailDono, telefone);
    this.donos.push(dono);
    this.salvarNoStorage("donos", this.donos);
  }

  // Remove um dono pelo índice e atualiza o localStorage
  removerDono(index) {
    this.donos.splice(index, 1);
    this.salvarNoStorage("donos", this.donos);
  }

  // Remove um pet pelo índice e atualiza o localStorage
  removerPet(index) {
    this.pets.splice(index, 1);
    this.salvarNoStorage("pets", this.pets);
  }

  // Retorna a lista de donos
  listarDonos() {
    return this.donos;
  }

  // Retorna a lista de pets
  listarPets() {
    return this.pets;
  }

  // Salva os dados no localStorage com a chave informada
  salvarNoStorage(chave, valor) {
    localStorage.setItem(chave, JSON.stringify(valor));
  }

  // Carrega os dados do localStorage com base na chave
  carregarDoStorage(chave) {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) : []; // Retorna um array vazio se não houver dados
  }
}

// Instancia o sistema de cadastro
const cadastro = new Cadastro();
// Obtém elementos do HTML
const form = document.getElementById("form");
const lista = document.getElementById("lista");

// Evento de envio do formulário
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Impede o recarregamento da página

  // Obtém os valores preenchidos no formulário
  const nomeDono = document.getElementById("nomeDono").value;
  const dataDeNascimento = document.getElementById("dataDeNascimento").value;
  const email = document.getElementById("email").value;
  const telefone = document.getElementById("telefone").value;

  const nomePet = document.getElementById("nomePet").value;
  const idadePet = document.getElementById("idadePet").value;

  // Adiciona os dados ao cadastro
  cadastro.adicionarDono(nomeDono, dataDeNascimento, email, telefone);
  cadastro.adicionarPet(nomePet, idadePet);

  form.reset();       // Limpa o formulário
  atualizarLista();   // Atualiza a lista exibida na tela
});

// Botões para filtrar listagem
document.getElementById("listarDonosBtn").addEventListener("click", listarSomenteDonos);
document.getElementById("listarPetsBtn").addEventListener("click", listarSomentePets);

// Lista todos os cadastros combinando donos e pets
function atualizarLista() {
  lista.innerHTML = "";

  const donos = cadastro.listarDonos();
  const pets = cadastro.listarPets();

  if (donos.length === 0) {
    lista.innerHTML = "<p>Nenhum cadastro foi realizado.</p>";
    return;
  }

  for (let i = 0; i < donos.length; i++) {
    const dono = donos[i];
    const pet = pets[i]; // Relaciona pet ao dono pela ordem

    // Cria uma div para exibir o cadastro
    const div = document.createElement("div");
    div.classList.add("registro");

    div.innerHTML = `
      <strong>Dono:</strong> ${dono.nomeDono}<br>
      <strong>Nascimento:</strong> ${dono.dataDeNascimento}<br>
      <strong>Email:</strong> ${dono.emailDono}<br>
      <strong>Telefone:</strong> ${dono.telefone}<br>
      <strong>Pet:</strong> ${pet ? pet.nomePet : "N/A"}<br>
      <strong>Idade do Pet:</strong> ${pet ? pet.idadePet : "N/A"}<br>
      <button onclick="remover(${i})">Remover</button>
    `;
    lista.appendChild(div);
  }
}

// Remove dono e pet ao clicar no botão
function remover(index) {
  cadastro.removerDono(index);
  cadastro.removerPet(index);
  atualizarLista();
  alert("Removido com sucesso!");
}

// Lista apenas os donos cadastrados
function listarSomenteDonos() {
  const donos = cadastro.listarDonos();

  if (donos.length === 0) {
    lista.innerHTML = "<p>Nenhum dono cadastrado.</p>";
    return;
  }

  lista.innerHTML = "";
  donos.forEach((dono, index) => {
    const div = document.createElement("div");
    div.classList.add("registro");

    div.innerHTML = `
      <strong>Dono:</strong> ${dono.nomeDono}<br>
      <strong>Nascimento:</strong> ${dono.dataDeNascimento}<br>
      <strong>Email:</strong> ${dono.emailDono}<br>
      <strong>Telefone:</strong> ${dono.telefone}<br>
      <button onclick="remover(${index})">Remover</button>
    `;
    lista.appendChild(div);
  });
}

// Lista apenas os pets cadastrados
function listarSomentePets() {
  const pets = cadastro.listarPets();

  if (pets.length === 0) {
    lista.innerHTML = "<p>Nenhum pet cadastrado.</p>";
    return;
  }

  lista.innerHTML = "";
  pets.forEach((pet, index) => {
    const div = document.createElement("div");
    div.classList.add("registro");

    div.innerHTML = `
      <strong>Pet:</strong> ${pet.nomePet}<br>
      <strong>Idade:</strong> ${pet.idadePet}<br>
      <button onclick="remover(${index})">Remover</button>
    `;
    lista.appendChild(div);
  });
}

// Exibe os cadastros ao carregar a página
atualizarLista();