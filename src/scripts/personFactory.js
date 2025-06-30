/**
 * @namespace PersonFactory
 * @description Módulo responsável pela criação de objetos Person.
 */
const PersonFactory = (() => {
    /**
     * Classe que representa uma pessoa.
     */
    class Person {
        /**
         * Cria uma nova pessoa.
         * @param {string} name - Nome da pessoa.
         * @param {string} birthdate - Data de nascimento.
         * @param {string} phone - Telefone.
         * @param {string} email - Email.
         * @param {string} [id] - ID único (opcional).
         */
        constructor(name, birthdate, phone, email, id = crypto.randomUUID()) {
            if (![name, birthdate, phone, email].every(Boolean)) {
                throw new Error("Todos os campos (nome, data de nascimento, telefone, email) são obrigatórios.");
            }
            this.id = id;
            this.name = name;
            this.birthdate = birthdate;
            this.phone = phone;
            this.email = email;
            console.log(`[PersonFactory] Pessoa criada: ${name}, ${birthdate}, ${phone}, ${email}, id: ${id}`);
        }

        /**
         * Retorna um objeto JSON apenas com as propriedades essenciais.
         * @returns {object}
         */
        toJSON() {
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
            const person = new Person(name, birthdate, phone, email, id);
            console.log('[PersonFactory] Instância de Person criada:', person);
            return person;
        }
    };
})();