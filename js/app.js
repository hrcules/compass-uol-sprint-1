// validação de formulários, evitar erros do usuario
const validacoes = {
  nome: {
    regex: /^[a-zA-ZÀ-ÿ\s]{5,}$/,
    msg: "Nome precisa ter no mínimo 5 caracteres.",
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    msg: "O formato do email é inválido.",
  },
  telefone: {
    regex: /^(\d{10,11}|\(\d{2}\)\s\d{4,5}-\d{4})$/,
    msg: "O formato do telefone é inválido.",
    opcional: true,
  },
};
// localStorage
const cadastro = {
  salvar: function (dados) {
    const todos = this.pegarTodos();
    if (todos.some((c) => c.email === dados.email)) {
      console.error("Error de email ja cadastrado");
      throw new Error("Este email já foi cadastrado.");
    }
    localStorage.setItem("cadastros", JSON.stringify([...todos, dados]));
  },

  pegarTodos: function () {
    return JSON.parse(localStorage.getItem("cadastros") || "[]");
  },

  remover: function (id) {
    const novos = this.pegarTodos().filter((c) => c.id !== id);
    localStorage.setItem("cadastros", JSON.stringify(novos));
  },

  buscar: function (nome) {
    return this.pegarTodos().filter((c) =>
      c.nome.toLowerCase().includes(nome.toLowerCase())
    );
  },
};
// regras e logicas pra aparecer erros no formulário
const interface = {
  iniciar: function () {
    console.log("App iniciado.");
    this.atualizarTabela();
    this.configEventos();
  },

  atualizarTabela: function (dados) {
    const tbody = document.getElementById("cadastrosTableBody");
    const dadosParaExibir = dados || cadastro.pegarTodos();

    tbody.innerHTML = dadosParaExibir
      .map(
        (pessoa) => `
          <tr>
            <td>${pessoa.nome}</td>
            <td>${new Date(pessoa.nascimento).toLocaleDateString("pt-BR")}</td>
            <td>${pessoa.telefone || "N/A"}</td>
            <td>${pessoa.email}</td>
            <td><button class="delete-btn" data-id="${
              pessoa.id
            }">Excluir</button></td>
          </tr>
        `
      )
      .join("");

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        cadastro.remover(btn.dataset.id);
        this.atualizarTabela();
      });
    });
  },

  validar: function (campo, valor) {
    if (campo === "nascimento") {
      const data = new Date(valor);
      const hoje = new Date();
      if (!valor) return "Data de nascimento é obrigatória.";
      if (data > hoje) return "A data de nascimento não pode ser no futuro.";
      if (hoje.getFullYear() - data.getFullYear() < 12)
        return "A idade mínima é de 12 anos.";
      return null;
    }

    const regra = validacoes[campo];
    if (!valor && !regra?.opcional) return "Este campo é obrigatório.";
    if (valor && regra && !regra.regex.test(valor)) return regra.msg;
    return null;
  },

  configEventos: function () {
    ["nome", "nascimento", "email", "telefone"].forEach((campo) => {
      document.getElementById(campo).addEventListener("blur", (e) => {
        const erro = this.validar(campo, e.target.value);
        this.mostrarErro(campo, erro);
      });
    });

    document.getElementById("cadastroForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const dados = {
        id: Date.now().toString(),
        nome: form.nome.value,
        nascimento: form.nascimento.value,
        telefone: form.telefone.value,
        email: form.email.value,
      };

      try {
        cadastro.salvar(dados);
        this.atualizarTabela();
        form.reset();
      } catch (erro) {
        this.mostrarErro("email", erro.message);
        console.error("Falha ao submeter formulário:", erro.message);
      }
    });

    document.getElementById("searchButton").addEventListener("click", () => {
      const termo = document.getElementById("searchInput").value;
      this.atualizarTabela(cadastro.buscar(termo));
    });

    document.getElementById("clearSearch").addEventListener("click", () => {
      document.getElementById("searchInput").value = "";
      this.atualizarTabela();
    });
  },

  mostrarErro: function (campo, mensagem) {
    const input = document.getElementById(campo);
    const errorDiv = input.nextElementSibling?.classList.contains(
      "erro-validacao"
    )
      ? input.nextElementSibling
      : document.createElement("div");

    if (mensagem) {
      errorDiv.className = "erro-validacao";
      errorDiv.textContent = mensagem;
      input.classList.add("invalido");
      input.after(errorDiv);
    } else {
      input.classList.remove("invalido");
      if (errorDiv.classList?.contains("erro-validacao")) {
        errorDiv.remove();
      }
    }
  },
};

window.onload = function () {
  interface.iniciar();
  // logica do telefone, pois estava aceitando mais de 11 digitos
  document.getElementById("telefone").addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.substring(0, 11);

    const totalDigits = value.length;

    if (totalDigits > 10) {
      value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (totalDigits > 6) {
      value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (totalDigits > 2) {
      value = value.replace(/(\d{2})(\d{0,5})/, "($1) $2");
    }

    e.target.value = value;
  });
};
