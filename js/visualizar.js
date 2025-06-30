document.addEventListener("DOMContentLoaded", function () {
  const tabela = document.getElementById("lista-usuarios");
  const btnAnterior = document.getElementById("btn-anterior");
  const btnProximo = document.getElementById("btn-proximo");
  const itensPorPagina = 20;
  let paginaAtual = 1;

  function carregarCadastros() {
    const dados = localStorage.getItem("cadastros");
    if (dados) {
      return JSON.parse(dados);
    } else {
      return [];
    }
  }

  function salvarCadastros(lista) {
    localStorage.setItem("cadastros", JSON.stringify(lista));
    console.log("Cadastros atualizados:", lista);
  }

  function excluirCadastro(id) {
    console.log("Excluir:", id);
    const lista = carregarCadastros();
    const novaLista = lista.filter(cadastro => cadastro.id !== id);
    salvarCadastros(novaLista);
    const totalPaginas = Math.ceil(novaLista.length / itensPorPagina);

    if (paginaAtual > totalPaginas) {
      if (totalPaginas > 0) {
        paginaAtual = totalPaginas;
      } else {
        paginaAtual = 1;
      }
    }

    mostrarCadastros();
  }

  function editarCadastro(id) {
    console.log("Edição:", id);
    window.location.href = `index.html?editId=${id}`;
  }

  function mostrarCadastros() {
    const lista = carregarCadastros();
    const totalPaginas = Math.ceil(lista.length / itensPorPagina);
    const inicio = (paginaAtual - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;
    const cadastrosPagina = lista.slice(inicio, fim);

    tabela.innerHTML = "";

    if (cadastrosPagina.length === 0) {
      tabela.innerHTML = "<tr><td colspan='7'>Nenhum cadastro encontrado.</td></tr>";
      return;
    }

    cadastrosPagina.forEach(cadastro => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${cadastro.nome}</td>
        <td>${cadastro.email}</td>
        <td>${cadastro.celular}</td>
        <td>${cadastro.cpf}</td>
        <td>${cadastro.dataNascimento}</td>
        <td>${cadastro.genero}</td>
        <td>
          <div class="acoes">
            <button class="btn-excluir" onclick="excluirCadastro('${cadastro.id}')">Excluir</button>
            <button class="btn-acao" onclick="editarCadastro('${cadastro.id}')">Editar</button>
          </div>
        </td>
      `;
      tabela.appendChild(linha);
    });

    if (paginaAtual > 1) {
      btnAnterior.style.display = "inline-block";
    } else {
      btnAnterior.style.display = "none";
    }

    if (paginaAtual < totalPaginas) {
      btnProximo.style.display = "inline-block";
    } else {
      btnProximo.style.display = "none";
    }
  }

  function buscarPorNome() {
    const nomeDigitado = document.getElementById("buscaNome").value.trim().toLowerCase();
    const lista = carregarCadastros();
    const resultado = lista.filter(cadastro => 
      cadastro.nome.toLowerCase().includes(nomeDigitado)
    );

    const tabela = document.getElementById("lista-usuarios");
    tabela.innerHTML = "";

    document.getElementById("btn-anterior").style.display = "none";
    document.getElementById("btn-proximo").style.display = "none";

    if (resultado.length === 0) {
      tabela.innerHTML = "<tr><td colspan='7'>Nenhum cadastro encontrado com esse nome.</td></tr>";
      return;
    }

    resultado.forEach(cadastro => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${cadastro.nome}</td>
        <td>${cadastro.email}</td>
        <td>${cadastro.celular}</td>
        <td>${cadastro.cpf}</td>
        <td>${cadastro.dataNascimento}</td>
        <td>${cadastro.genero}</td>
        <td>
          <div class="acoes">
            <button class="btn-excluir" onclick="excluirCadastro('${cadastro.id}')">Excluir</button>
            <button class="btn-acao" onclick="editarCadastro('${cadastro.id}')">Editar</button>
          </div>
        </td>
      `;
      tabela.appendChild(linha);
    });
  }

  function limparBuscaNome() {
    document.getElementById("buscaNome").value = "";
    document.getElementById("btn-anterior").style.display = "inline-block";
    document.getElementById("btn-proximo").style.display = "inline-block";
    mostrarCadastros();
  }

  btnAnterior.addEventListener("click", () => {
    if (paginaAtual > 1) {
      paginaAtual--;
      mostrarCadastros();
    }
  });

  btnProximo.addEventListener("click", () => {
    const totalPaginas = Math.ceil(carregarCadastros().length / itensPorPagina);
    if (paginaAtual < totalPaginas) {
      paginaAtual++;
      mostrarCadastros();
    }
  });

  window.excluirCadastro = excluirCadastro;
  window.editarCadastro = editarCadastro;
  window.buscarPorNome = buscarPorNome;
  window.limparBuscaNome = limparBuscaNome;

  mostrarCadastros();
});
