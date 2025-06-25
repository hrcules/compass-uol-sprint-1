// src/js/personFactory.js

/**
 * @namespace PersonFactory
 * @description Módulo responsável pela criação de objetos Person.
 */
const PersonFactory = (function() {
    /**
     * @class Person
     * @description Representa uma pessoa com suas informações cadastrais.
     * @param {string} name - O nome da pessoa.
     * @param {string} birthdate - A data de nascimento da pessoa (formato YYYY-MM-DD).
     * @param {string} phone - O telefone da pessoa.
     * @param {string} email - O email da pessoa.
     * @param {string} [id] - O ID único da pessoa. Se não fornecido, será gerado um UUID.
     */
    class Person {
        constructor(name, birthdate, phone, email, id) {
            if (!name || !birthdate || !phone || !email) {
                console.error("Erro: Todos os campos (nome, data de nascimento, telefone, email) são obrigatórios para criar uma Pessoa.");
                throw new Error("Campos obrigatórios ausentes.");
            }

            this.id = id || crypto.randomUUID(); // Gera um UUID único se o ID não for fornecido
            this.name = name;
            this.birthdate = birthdate;
            this.phone = phone;
            this.email = email;

            console.log(`Debug: Nova instância de Person criada com ID: ${this.id}`);
        }

        /**
         * @method update
         * @description Atualiza as informações da pessoa.
         * @param {object} updates - Objeto contendo as propriedades a serem atualizadas.
         */
        update(updates) {
            if (updates.name) this.name = updates.name;
            if (updates.birthdate) this.birthdate = updates.birthdate;
            if (updates.phone) this.phone = updates.phone;
            if (updates.email) this.email = updates.email;
            console.log(`Debug: Pessoa com ID ${this.id} atualizada.`, this);
        }

        /**
         * @method toJSON
         * @description Retorna uma representação JSON do objeto Person.
         * @returns {object} Um objeto simples com as propriedades da pessoa.
         */
        toJSON() {
            return {
                id: this.id,
                name: this.name,
                birthdate: this.birthdate,
                phone: this.phone,
                email: this.email
            };
        }
    }

    return {
        /**
         * @method createPerson
         * @description Cria e retorna uma nova instância de Person.
         * @param {string} name - O nome da pessoa.
         * @param {string} birthdate - A data de nascimento da pessoa (formato YYYY-MM-DD).
         * @param {string} phone - O telefone da pessoa.
         * @param {string} email - O email da pessoa.
         * @param {string} [id] - O ID único da pessoa. Se não fornecido, será gerado um UUID.
         * @returns {Person} Uma nova instância de Person.
         */
        createPerson: function(name, birthdate, phone, email, id) {
            console.log("Debug: Chamando PersonFactory.createPerson para criar uma nova pessoa.");
            return new Person(name, birthdate, phone, email, id);
        }
    };
})();