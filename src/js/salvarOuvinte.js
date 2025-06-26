// Define a chave onde os dados dos ouvintes serão armazenados
const CHAVE_LOCAL = 'swiftcore-ouvintes';

/**
 * Busca todos os ouvintes cadastrados no localStorage.
 * Se não houver nenhum, retorna uma lista vazia.
 */
export function buscarOuvintes() {
  return JSON.parse(localStorage.getItem(CHAVE_LOCAL)) || [];
}

/**
 * Salva um novo ouvinte no localStorage.
 * Ele é adicionado à lista já existente.
 */
export function salvarOuvinte(ouvinte) {
  const dados = buscarOuvintes();          // pega os ouvintes atuais
  dados.push(ouvinte);                     // adiciona o novo
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(dados)); // salva de volta
}

/**
 * Deleta um ouvinte pelo ID.
 * Filtra a lista e salva novamente.
 */
export function deletarOuvinte(id) {
  const dados = buscarOuvintes().filter(ouvinte => ouvinte.id !== id);
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(dados));
}
