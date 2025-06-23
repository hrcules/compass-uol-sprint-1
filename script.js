document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPessoa");

  // Se já existir dados salvos, você poderia preencher os campos:
  const dadosSalvos = localStorage.getItem("pessoa");
  if (dadosSalvos) {
    const pessoa = JSON.parse(dadosSalvos);
    document.getElementById("nome").value = pessoa.nome || "";
    document.getElementById("email").value = pessoa.email || "";
    document.getElementById("telefone").value = pessoa.telefone || "";
    document.getElementById("dataNascimento").value = pessoa.dataNascimento || "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Captura valores
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const dataNascimento = document.getElementById("dataNascimento").value;

    // Monta objeto
    const pessoa = { nome, email, telefone, dataNascimento };

    // Salva no LocalStorage
    localStorage.setItem("pessoa", JSON.stringify(pessoa));

    alert("Dados salvos com sucesso!");
    form.reset();
  });
});
