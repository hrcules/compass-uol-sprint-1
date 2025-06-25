// src/js/storageService.js

/**
 * @namespace StorageService
 * @description Módulo responsável por interagir com o localStorage para armazenar e recuperar dados de pessoas.
 */
const StorageService = (function() {
    const STORAGE_KEY = 'compassPeopleData';

    /**
     * @method _loadData
     * @description Carrega os dados de pessoas do localStorage.
     * @returns {Array<object>} Um array de objetos de pessoas, ou um array vazio se não houver dados.
     * @private
     */
    function _loadData() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Erro ao carregar dados do localStorage:", e);
            return [];
        }
    }

    /**
     * @method _saveData
     * @description Salva os dados de pessoas no localStorage.
     * @param {Array<object>} data - O array de objetos de pessoas a ser salvo.
     * @private
     */
    function _saveData(data) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            console.log("Debug: Dados salvos no localStorage.");
        } catch (e) {
            console.error("Erro ao salvar dados no localStorage:", e);
        }
    }

    return {
        /**
         * @method addPerson
         * @description Adiciona uma nova pessoa ao armazenamento.
         * @param {object} person - O objeto pessoa a ser adicionado.
         * @returns {void}
         */
        addPerson: function(person) {
            console.log("Debug: Chamando StorageService.addPerson.");
            const people = _loadData();
            people.push(person.toJSON()); // Armazena a representação JSON
            _saveData(people);
            console.log(`Debug: Pessoa '${person.name}' adicionada ao localStorage.`);
        },

        /**
         * @method getAllPeople
         * @description Recupera todas as pessoas armazenadas.
         * @returns {Array<object>} Um array de objetos de pessoas.
         */
        getAllPeople: function() {
            console.log("Debug: Chamando StorageService.getAllPeople.");
            return _loadData();
        },

        /**
         * @method getPersonById
         * @description Recupera uma pessoa pelo seu ID.
         * @param {string} id - O ID da pessoa a ser recuperada.
         * @returns {object|undefined} O objeto pessoa se encontrado, caso contrário, undefined.
         */
        getPersonById: function(id) {
            console.log(`Debug: Chamando StorageService.getPersonById para ID: ${id}.`);
            const people = _loadData();
            return people.find(p => p.id === id);
        },

        /**
         * @method updatePerson
         * @description Atualiza as informações de uma pessoa existente.
         * @param {object} updatedPerson - O objeto pessoa com as informações atualizadas (deve conter o ID).
         * @returns {boolean} True se a pessoa foi atualizada, false caso contrário.
         */
        updatePerson: function(updatedPerson) {
            console.log("Debug: Chamando StorageService.updatePerson.");
            let people = _loadData();
            const index = people.findIndex(p => p.id === updatedPerson.id);
            if (index !== -1) {
                people[index] = updatedPerson.toJSON(); // Atualiza com a representação JSON
                _saveData(people);
                console.log(`Debug: Pessoa com ID ${updatedPerson.id} atualizada no localStorage.`);
                return true;
            }
            console.warn(`Debug: Pessoa com ID ${updatedPerson.id} não encontrada para atualização.`);
            return false;
        },

        /**
         * @method deletePerson
         * @description Deleta uma pessoa pelo seu ID.
         * @param {string} id - O ID da pessoa a ser deletada.
         * @returns {boolean} True se a pessoa foi deletada, false caso contrário.
         */
        deletePerson: function(id) {
            console.log(`Debug: Chamando StorageService.deletePerson para ID: ${id}.`);
            let people = _loadData();
            const initialLength = people.length;
            people = people.filter(p => p.id !== id);
            _saveData(people);
            if (people.length < initialLength) {
                console.log(`Debug: Pessoa com ID ${id} removida do localStorage.`);
                return true;
            }
            console.warn(`Debug: Pessoa com ID ${id} não encontrada para deleção.`);
            return false;
        }
    };
})();