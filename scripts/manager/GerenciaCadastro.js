import { UserFactory } from "../factory/UserFactory.js";
import { StorageService } from "../storageservice/Storage.js";

export const GerenciaCadastro = {
    CHAVE_STORAGE: 'cadastroUsuarios',

    salvar: function(user){
        const users = this.carregarTodos()
        // usa o email como base
        users[user.email] = user
        StorageService.salvar(this.CHAVE_STORAGE, users)
    },

    buscarPorEmail: function(email){
        const users = this.carregarTodos()
        const dados = users[email]
        return UserFactory.recriar(dados)
    },

    excluirPorEmail: function(email){
        const users = this.carregarTodos()
        if (users[email]){
            delete users[email]
            StorageService.salvar(this.CHAVE_STORAGE, users)
            return true
        }
        return false
    },

    carregarTodos: function(){
        return StorageService.carregar(this.CHAVE_STORAGE) || {}
    }
}