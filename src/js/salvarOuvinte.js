// chave do local storage
const CHAVE_LOCAL = 'swiftcore-ouvintes';

export function buscarOuvintes() {
  return JSON.parse(localStorage.getItem(CHAVE_LOCAL)) || [];
}

export function salvarOuvinte(ouvinte) {
  const dados = buscarOuvintes();          
  dados.push(ouvinte);                     
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(dados)); 
}

export function deletarOuvinte(id) {
  const dados = buscarOuvintes().filter(ouvinte => ouvinte.id !== id);
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(dados));
}
