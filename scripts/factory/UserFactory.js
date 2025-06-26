export const UserFactory = {
    criar: function(nome, email, telefone, nasc){
        return {
            nome,
            email,
            telefone,
            nasc,

            // método para retornar o HTML com os dados
            getInfo: function(){
                return `
                    <p><strong>Nome:</strong> ${this.nome}</p>
                    <p><strong>E-mail:</strong> ${this.email}</p>
                    <p><strong>Telefone:</strong> ${this.telefone}</p>
                    <p><strong>Nascimento:</strong> ${this.nasc}</p>
                `
            }
        }
    },
    
    // recriar o objeto pra poder mostrar as informações
    recriar: function(dados) {
        if (!dados) return null
        const user = this.criar(dados.nome, dados.email, dados.telefone, dados.nasc);
        return user
    }
}