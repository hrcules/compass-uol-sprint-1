const CadastroFactory = {
    criar: function (nome, email, celular, cpf, dataNascimento, genero) {
      return {
        id: Date.now().toString(),
        nome,
        email,
        celular,
        cpf,
        dataNascimento,
        genero
      };
    }
  };
  
  function carregarCadastros() {
    const dados = localStorage.getItem("cadastros");
    console.log("Botão salvar");
    if (dados) {
      return JSON.parse(dados);
    } else {
      return [];
    }
  }
  
  function salvarCadastros(lista) {
    localStorage.setItem("cadastros", JSON.stringify(lista));
    console.log("Cadastros salvos:", lista);
  }
  
  function mostrarMensagem(mensagem) {
    const msg = document.getElementById("mensagem");
    msg.textContent = mensagem;
    msg.style.display = "block";
    setTimeout(() => msg.style.display = "none", 3000);
  }
  
  function limparFormulario() {
    document.getElementById("form-cadastro").reset();
    document.getElementById("generoOutro").classList.add("hidden");
  }
  
  document.getElementById("genero").addEventListener("change", function () {
    const outro = document.getElementById("generoOutro");
    if (this.value === "Outro") {
      outro.classList.remove("hidden");
    } else {
      outro.classList.add("hidden");
      outro.value = "";
    }
    });

  document.addEventListener("DOMContentLoaded", function () {
    const parametro = window.location.search;
    let editId = null;
    if (parametro.includes("editId=")) {
      editId = parametro.split("editId=")[1];
    }
    if (editId) {
      const cadastros = carregarCadastros();
      const cadastro = cadastros.find(function (cadastro) {
        return cadastro.id === editId;
      });
      if (cadastro) {
        document.getElementById("nome").value = cadastro.nome;
        document.getElementById("email").value = cadastro.email;
        document.getElementById("celular").value = cadastro.celular;
        document.getElementById("cpf").value = cadastro.cpf;
        document.getElementById("dataNascimento").value = cadastro.dataNascimento;
        const genero = document.getElementById("genero");
        const outro = document.getElementById("generoOutro");
        if (cadastro.genero === "Masculino" || cadastro.genero === "Feminino") {
            genero.value = cadastro.genero;
            outro.classList.add("hidden");
        } else if (cadastro.genero === "" || cadastro.genero == null) {
          genero.value = "";           
          outro.classList.add("hidden"); 
        } else {
            genero.value = "Outro";
            outro.classList.remove("hidden");
            outro.value = cadastro.genero;
        }
        document.getElementById("form-cadastro").setAttribute("data-edit-id", editId);
      }
    }
  });

  document.getElementById("form-cadastro").addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const celular = document.getElementById("celular").value;
  const cpf = document.getElementById("cpf").value;
  const dataNascimento = document.getElementById("dataNascimento").value;
  const generoSelect = document.getElementById("genero").value;
  const generoOutro = document.getElementById("generoOutro").value;
  let generoFinal;
  if (generoSelect === "Outro") {
    generoFinal = generoOutro;
  } else {
    generoFinal = generoSelect;
  }
  const cadastros = carregarCadastros();
  const editId = this.getAttribute("data-edit-id");
  if (editId) {
    const index = cadastros.findIndex(cadastro => cadastro.id === editId);
    if (index !== -1) {
      cadastros[index] = {
        id: editId,
        nome,
        email,
        celular,
        cpf,
        dataNascimento,
        genero: generoFinal
      };
      salvarCadastros(cadastros);
      console.log("Cadastro atualizado:", cadastros[index]);
      mostrarMensagem("Cadastro atualizado com sucesso!");
      this.removeAttribute("data-edit-id");
    }
  } else {
    const novoCadastro = CadastroFactory.criar(nome, email, celular, cpf, dataNascimento, generoFinal);
    cadastros.push(novoCadastro);
    salvarCadastros(cadastros);
    console.log("Cadastro salvo:", novoCadastro);
    mostrarMensagem("Usuário cadastrado com sucesso!");
  }
  limparFormulario();
});

  