function criarPessoa(nome, data, telefone, email){
    const Pessoa = {
        nome: nome,
        dataNascimento: data,
        telefone: telefone,
        email: email,

    }
    return Pessoa;
}

function enviarFormulario(event) {
    event.preventDefault();
    
    const nome = document.getElementById('inputNome').value;
    const email = document.getElementById('inputEmail').value;
    const data = document.getElementById('inputDataNasc').value;
    const telefone = document.getElementById('inputTelefone').value;
    
    if (addArray(nome, data, telefone, email)) {
        const modal = bootstrap.Modal.getInstance(document.getElementById('modalCadastrar'));
        modal.hide();
    }
}

function addArray(nome, data, telefone, email){
    try {
        const pessoa = criarPessoa(nome, data, telefone, email);
        let pessoasRec = JSON.parse(localStorage.getItem('pessoasRec')) || [];

        pessoasRec.push(pessoa);

        localStorage.setItem('pessoasRec',JSON.stringify(pessoasRec));
        document.getElementById('formCadastro').reset();
        return true;
    } catch (erro){
        console.error("Erro na funçao addArray", erro);
        return false;
    }
}

function removerArray(nome, email){
    let pessoasRec = JSON.parse(localStorage.getItem('pessoasRec')) || [];
    const pessoasUpdate = pessoasRec.filter(pessoa => !(pessoa.nome === nome && pessoa.email === email));
    localStorage.setItem('pessoasRec',JSON.stringify(pessoasUpdate));

    iniciarTabela();
}

function iniciarTabela(){
    document.getElementById('inputPesquisa').value = '';
    busca();
}

function busca(x){
    const pessoasRec = JSON.parse(localStorage.getItem('pessoasRec')) || [];
    const tabelaResultados = document.getElementById('tabelaResultados');
    let html = '';

    const resultados = x ?pessoasRec.filter(pessoa => pessoa.nome.toLowerCase().includes(x)) :pessoasRec;

    resultados.forEach(pessoa => {
            html += `
                <tr>
                    <td>${pessoa.nome}</td>
                    <td>${pessoa.email}</td>
                    <td>${pessoa.telefone}</td>
                    <td>${pessoa.dataNascimento}</td>
                    <td>
                        <div class="btn-group" role="group">
                            <button type="button" class="btn btn-outline-info">Modificar</button>
                            <button type="button" class="btn btn-outline-danger" 
                                onclick="removerArray('${pessoa.nome}', '${pessoa.email}')">
                                Deletar
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

    tabelaResultados.innerHTML = html || '<tr><td colspan="5">Nenhum resultado encontrado</td></tr>';
}