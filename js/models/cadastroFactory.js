class CadastroBase {
  constructor(dados) {
    Object.assign(this, dados);
  }
}

export function CadastroFactory(tipo, dados) {
  switch (tipo) {
    case "usuario":
      return new CadastroBase({
        nome: dados.nome,
        dataNascimento: dados.dataNascimento,
        telefone: dados.telefone,
        email: dados.email
      });
  }
}
