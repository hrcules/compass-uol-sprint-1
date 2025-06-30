// Função para criar um novo ouvinte com as informações recebidas
export function criarOuvinte({ nome, nascimento, telefone, email }) {
  return {
    id: Date.now(),
    nome,
    nascimento,
    telefone,
    email
  };
}
