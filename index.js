const petFactory = {
  criarPet(nomePet, idadePet) {
    return { nomePet, idadePet };
  }
};

const donoFactory = {
  criarPessoa(nomeDono, dataDeNascimento, emailDono, telefone) {
    return { nomeDono, dataDeNascimento, emailDono, telefone };
  }
};

class Cadastro {
  constructor() {
    this.pets = this.carregarDoStorage("pets");
    this.donos = this.carregarDoStorage("donos");
  }

  adicionarPet(nomePet, idadePet) {
    const pet = petFactory.criarPet(nomePet, idadePet);
    this.pets.push(pet);
    this.salvarNoStorage("pets", this.pets);
    alert("Cadastrado com sucesso! 😍")
  }

  adicionarDono(nomeDono, dataDeNascimento, emailDono, telefone) {
    const dono = donoFactory.criarPessoa(nomeDono, dataDeNascimento, emailDono, telefone);
    this.donos.push(dono);
    this.salvarNoStorage("donos", this.donos);
  }

  removerDono(index) {
    this.donos.splice(index, 1);
    this.salvarNoStorage("donos", this.donos);
  }

  removerPet(index) {
    this.pets.splice(index, 1);
    this.salvarNoStorage("pets", this.pets);
  }

  listarDonos() {
    return this.donos;
  }

  listarPets() {
    return this.pets;
  }

  salvarNoStorage(chave, valor) {
    localStorage.setItem(chave, JSON.stringify(valor));
  }

  carregarDoStorage(chave) {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) : [];
  }
}

const cadastro = new Cadastro();
const form = document.getElementById("form");
const lista = document.getElementById("lista");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nomeDono = document.getElementById("nomeDono").value;
  const dataDeNascimento = document.getElementById("dataDeNascimento").value;
  const email = document.getElementById("email").value;
  const telefone = document.getElementById("telefone").value;

  const nomePet = document.getElementById("nomePet").value;
  const idadePet = document.getElementById("idadePet").value;

  cadastro.adicionarDono(nomeDono, dataDeNascimento, email, telefone);
  cadastro.adicionarPet(nomePet, idadePet);

  form.reset();
  atualizarLista();
});

document.getElementById("listarDonosBtn").addEventListener("click", listarSomenteDonos);
document.getElementById("listarPetsBtn").addEventListener("click", listarSomentePets);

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
    const pet = pets[i];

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

function remover(index) {
  cadastro.removerDono(index);
  cadastro.removerPet(index);
  atualizarLista();
  alert("Removido com sucesso! ✅")
}

function listarSomenteDonos() {
  const donos = cadastro.listarDonos(); // ⬅ adicionado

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

function listarSomentePets() {
  const pets = cadastro.listarPets(); // ⬅ adicionado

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


atualizarLista();
