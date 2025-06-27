const validacoes = {};

// localStorage
const cadastro = {
  salvar: function (dados) {
    const todos = this.pegarTodos();
    if (todos.some((c) => c.email === dados.email)) {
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

const interface = {};

window.onload = function () {};
