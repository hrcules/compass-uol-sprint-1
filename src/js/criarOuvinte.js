// Função para criar um novo ouvinte com as informações recebidas
export function criarOuvinte({ nome, nascimento, telefone, email }) {
  return {
    id: crypto.randomUUID(), // gera um ID único para o ouvinte
    nome,
    nascimento,
    telefone,
    email,
    criadoEm: new Date().toISOString() // registra data e hora do cadastro
  };
}
