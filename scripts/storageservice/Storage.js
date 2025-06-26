
export const StorageService = {
    salvar: function(chave, valor){
        // conversão para json
        localStorage.setItem(chave, JSON.stringify(valor))
        //console.log('salvcou')
    },

    carregar: function(chave){
        const dados = localStorage.getItem(chave)
        // converte de JSON para objeto de novo ou retorna null
        return dados ? JSON.parse(dados) : null
    },

    remover: function(chave){
        localStorage.removeItem(chave)
    },

    removerTudo: function(){
        localStorage.clear()
    }
}