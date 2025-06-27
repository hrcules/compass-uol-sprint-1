function getNextid(){
    let id =localStorage.getItem('idNumber');
    id = id ? parseInt(id) + 1 : 1;
    localStorage.setItem('idNumber',id);
    return id;
}

function criarPessoa(nome,dataNascimento,telefone,email){
    return {id: getNextid(),
        nome,
        dataNascimento,
        telefone,
        email
    }
}

function salvarPessoa(pessoa){
    const pessoas=buscarPessoa();
    pessoas.push(pessoa);
    localStorage.setItem('cadastros',JSON.stringify(pessoas));
    console.log('Pessoa salva: ', pessoa);
}

function buscarPessoa(){
    const dados= JSON.parse(localStorage.getItem('cadastros')) || [];
    return dados.filter(pessoa=>pessoa && pessoa.nome);
}

function mostrarPessoa() {
    const tabela = document.getElementById('list-User');
    tabela.innerHTML = '';
    buscarPessoa().forEach(pessoa => {
        tabela.innerHTML += `
            <tr>
                <td>${pessoa.id}</td>
                <td>${pessoa.nome}</td>
                <td>${pessoa.dataNascimento}</td>
                <td>${pessoa.telefone}</td>
                <td>${pessoa.email}</td>
                <td><button class="btn-excluir" onclick="removerPessoa(${pessoa.id})">Remover</button></td>
            </tr>
        `;
    });
}

function removerPessoa(id){
    let pessoas= buscarPessoa();
    pessoas=pessoas.filter(p=>p.id !==id);
    localStorage.setItem('cadastros',JSON.stringify(pessoas));
    mostrarPessoa();
}

document.addEventListener('DOMContentLoaded',()=>{
    mostrarPessoa();
})