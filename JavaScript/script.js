class PessoaFactory {
  static criarPessoa(dados) {
    return new Pessoa(dados)
  }
}

class Pessoa {
  constructor({ nome, dataNascimento, telefone, email }) {
    this.id = this.gerarId()
    this.nome = nome
    this.dataNascimento = dataNascimento
    this.telefone = telefone
    this.email = email
    this.dataCadastro = new Date().toISOString()
  }

  gerarId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  calcularIdade() {
    const [ano, mes, dia] = this.dataNascimento.split("-").map(Number)
    const nascimento = new Date(ano, mes - 1, dia)
    const hoje = new Date()
    let idade = hoje.getFullYear() - nascimento.getFullYear()
    const mesAtual = hoje.getMonth() - nascimento.getMonth()
    if (mesAtual < 0 || (mesAtual === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--
    }
    return idade
  }

  formatarTelefone() {
    const telefone = this.telefone.replace(/\D/g, "")
    if (telefone.length === 11) {
      return telefone.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    } else if (telefone.length === 10) {
      return telefone.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3")
    }
    return this.telefone
  }

  formatarData() {
    const [ano, mes, dia] = this.dataNascimento.split("-")
    return `${dia}/${mes}/${ano}`
  }
}

class GerenciadorCadastro {
  constructor() {
    this.chaveStorage = "cadastroPessoas"
    this.pessoas = this.carregarDados()
    this.inicializarEventos()
    this.listarTodos()
    this.atualizarContador()
  }

  inicializarEventos() {
    document.getElementById("cadastroForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.cadastrarPessoa()
    })

    document.getElementById("limparForm").addEventListener("click", () => {
      this.limparFormulario()
    })

    document.getElementById("searchBtn").addEventListener("click", () => {
      this.buscarPessoas()
    })

    document.getElementById("searchInput").addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.buscarPessoas()
      }
    })

    document.getElementById("listarTodos").addEventListener("click", () => {
      this.listarTodos()
    })

    document.getElementById("limparTodos").addEventListener("click", () => {
      this.confirmarLimpezaTotal()
    })

    document.getElementById("confirmYes").addEventListener("click", () => {
      this.executarAcaoConfirmada()
    })

    document.getElementById("confirmNo").addEventListener("click", () => {
      this.fecharModal()
    })

    document.getElementById("confirmModal").addEventListener("click", (e) => {
      if (e.target.id === "confirmModal") {
        this.fecharModal()
      }
    })

    document.getElementById("telefone").addEventListener("input", (e) => {
      this.formatarTelefoneInput(e.target)
    })
  }

  cadastrarPessoa() {
    const dados = this.obterDadosFormulario()

    if (!this.validarDados(dados)) {
      return
    }

    if (this.emailJaExiste(dados.email)) {
      this.mostrarToast("E-mail já cadastrado!", "error")
      return
    }

    try {
      const pessoa = PessoaFactory.criarPessoa(dados)
      this.pessoas.push(pessoa)
      this.salvarDados()
      this.limparFormulario()
      this.listarTodos()
      this.atualizarContador()
      this.mostrarToast("Pessoa cadastrada com sucesso!", "success")
    } catch (error) {
      this.mostrarToast("Erro ao cadastrar pessoa!", "error")
      console.error("Erro:", error)
    }
  }

  obterDadosFormulario() {
    return {
      nome: document.getElementById("nome").value.trim(),
      dataNascimento: document.getElementById("dataNascimento").value,
      telefone: document.getElementById("telefone").value.trim(),
      email: document.getElementById("email").value.trim().toLowerCase(),
    }
  }

  validarDados(dados) {
    if (!dados.nome || !dados.dataNascimento || !dados.telefone || !dados.email) {
      this.mostrarToast("Todos os campos são obrigatórios!", "error")
      return false
    }

    if (!this.validarEmail(dados.email)) {
      this.mostrarToast("E-mail inválido!", "error")
      return false
    }

    if (!this.validarIdade(dados.dataNascimento)) {
      this.mostrarToast("Data de nascimento inválida!", "error")
      return false
    }

    return true
  }

  validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  validarIdade(dataNascimento) {
    const hoje = new Date()
    const nascimento = new Date(dataNascimento)
    return nascimento <= hoje && nascimento >= new Date("1900-01-01")
  }

  emailJaExiste(email) {
    return this.pessoas.some((pessoa) => pessoa.email === email)
  }

  formatarTelefoneInput(input) {
    let valor = input.value.replace(/\D/g, "")

    if (valor.length <= 11) {
      if (valor.length <= 10) {
        valor = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
      } else {
        valor = valor.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3")
      }
    }

    input.value = valor
  }

  buscarPessoas() {
    const termo = document.getElementById("searchInput").value.trim().toLowerCase()

    if (!termo) {
      this.listarTodos()
      return
    }

    const resultados = this.pessoas.filter(
      (pessoa) => pessoa.nome.toLowerCase().includes(termo) || pessoa.email.toLowerCase().includes(termo),
    )

    this.renderizarLista(resultados)

    if (resultados.length === 0) {
      this.mostrarToast("Nenhuma pessoa encontrada!", "warning")
    }
  }

  listarTodos() {
    document.getElementById("searchInput").value = ""
    this.renderizarLista(this.pessoas)
  }

  renderizarLista(pessoas) {
    const container = document.getElementById("listaPessoas")

    if (pessoas.length === 0) {
      container.innerHTML = `
                <div class="empty-state">
                    <h3>Nenhuma pessoa cadastrada</h3>
                    <p>Comece cadastrando uma nova pessoa usando o formulário ao lado.</p>
                </div>
            `
      return
    }

    const html = pessoas
      .map(
        (pessoa) => `
            <div class="pessoa-card">
                <div class="pessoa-info">
                    <div>
                        <strong>Nome:</strong>
                        <span>${pessoa.nome}</span>
                    </div>
                    <div>
                        <strong>Idade:</strong>
                        <span>${pessoa.calcularIdade()} anos</span>
                    </div>
                    <div>
                        <strong>Data Nascimento:</strong>
                        <span>${pessoa.formatarData()}</span>
                    </div>
                    <div>
                        <strong>Telefone:</strong>
                        <span>${pessoa.formatarTelefone()}</span>
                    </div>
                    <div>
                        <strong>E-mail:</strong>
                        <span>${pessoa.email}</span>
                    </div>
                    <div>
                        <strong>Cadastrado em:</strong>
                        <span>${new Date(pessoa.dataCadastro).toLocaleDateString("pt-BR")}</span>
                    </div>
                </div>
                <div class="pessoa-actions">
                    <button class="btn btn-danger btn-small" onclick="gerenciador.confirmarExclusao('${pessoa.id}')">
                        🗑️ Excluir
                    </button>
                </div>
            </div>
        `,
      )
      .join("")

    container.innerHTML = html
  }

  confirmarExclusao(id) {
    const pessoa = this.pessoas.find((p) => p.id === id)
    if (!pessoa) return

    this.acaoConfirmada = () => this.excluirPessoa(id)
    this.mostrarModal(`Tem certeza que deseja excluir ${pessoa.nome}?`)
  }

  excluirPessoa(id) {
    const index = this.pessoas.findIndex((p) => p.id === id)
    if (index !== -1) {
      const pessoa = this.pessoas[index]
      this.pessoas.splice(index, 1)
      this.salvarDados()
      this.listarTodos()
      this.atualizarContador()
      this.mostrarToast(`${pessoa.nome} foi excluído(a) com sucesso!`, "success")
    }
  }

  confirmarLimpezaTotal() {
    if (this.pessoas.length === 0) {
      this.mostrarToast("Não há dados para limpar!", "warning")
      return
    }

    this.acaoConfirmada = () => this.limparTodosDados()
    this.mostrarModal("Tem certeza que deseja excluir TODOS os dados? Esta ação não pode ser desfeita!")
  }

  limparTodosDados() {
    this.pessoas = []
    this.salvarDados()
    this.listarTodos()
    this.atualizarContador()
    this.mostrarToast("Todos os dados foram excluídos!", "success")
  }

  atualizarContador() {
    document.getElementById("contador").textContent = this.pessoas.length
  }

  mostrarModal(mensagem) {
    document.getElementById("confirmMessage").textContent = mensagem
    document.getElementById("confirmModal").style.display = "block"
  }

  fecharModal() {
    document.getElementById("confirmModal").style.display = "none"
    this.acaoConfirmada = null
  }

  executarAcaoConfirmada() {
    if (this.acaoConfirmada) {
      this.acaoConfirmada()
    }
    this.fecharModal()
  }

  limparFormulario() {
    document.getElementById("cadastroForm").reset()
  }

  mostrarToast(mensagem, tipo = "success") {
    const toast = document.getElementById("toast")
    const toastMessage = document.getElementById("toastMessage")

    toastMessage.textContent = mensagem
    toast.className = `toast ${tipo}`
    toast.classList.add("show")

    setTimeout(() => {
      toast.classList.remove("show")
    }, 3000)
  }

  carregarDados() {
    try {
      const dados = localStorage.getItem(this.chaveStorage)
      if (dados) {
        const pessoasData = JSON.parse(dados)
        return pessoasData.map((data) => {
          const pessoa = new Pessoa(data)
          pessoa.id = data.id
          pessoa.dataCadastro = data.dataCadastro
          return pessoa
        })
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
      this.mostrarToast("Erro ao carregar dados salvos!", "error")
    }
    return []
  }

  salvarDados() {
    try {
      localStorage.setItem(this.chaveStorage, JSON.stringify(this.pessoas))
    } catch (error) {
      console.error("Erro ao salvar dados:", error)
      this.mostrarToast("Erro ao salvar dados!", "error")
    }
  }
}

let gerenciador
document.addEventListener("DOMContentLoaded", () => {
  gerenciador = new GerenciadorCadastro()
})