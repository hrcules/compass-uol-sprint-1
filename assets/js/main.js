function criarPessoa(nome, data, telefone, email){
    const Pessoa = {
        nome: nome,
        dataNascimento: data,
        telefone: telefone,
        email: email,

        getNome: function(){
            return this.nome;
        },

        getDataNascimento: function(){
            return this.dataNascimento;
        },

        getTelefone: function(){
            return this.telefone;
        },

        getEmail: function(){
            return this.email;
        }

    }
}