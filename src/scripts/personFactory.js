// src/js/personFactory.js

/**
 * @namespace PersonFactory
 * @description Módulo responsável pela criação de objetos Person.
 */
const PersonFactory = (() => {
    class Person {
        constructor(name, birthdate, phone, email, id = crypto.randomUUID()) {
            if (![name, birthdate, phone, email].every(Boolean)) {
                throw new Error("Todos os campos (nome, data de nascimento, telefone, email) são obrigatórios.");
            }
            this.id = id;
            this.name = name;
            this.birthdate = birthdate;
            this.phone = phone;
            this.email = email;
        }

        toJSON() {
            // Retorna apenas as propriedades essenciais
            const { id, name, birthdate, phone, email } = this;
            return { id, name, birthdate, phone, email };
        }
    }

    return {
        /**
         * Cria e retorna uma nova instância de Person.
         * @param {string} name
         * @param {string} birthdate
         * @param {string} phone
         * @param {string} email
         * @param {string} [id]
         * @returns {Person}
         */
        createPerson(name, birthdate, phone, email, id) {
            return new Person(name, birthdate, phone, email, id);
        }
    };
})();