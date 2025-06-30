// src/js/storageService.js

/**
 * @namespace StorageService
 * @description Módulo responsável por interagir com o localStorage para armazenar e recuperar dados de pessoas.
 */
const StorageService = (() => {
    const STORAGE_KEY = 'compassPeopleData';

    // Carrega os dados do localStorage
    const _loadData = () => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Erro ao carregar dados do localStorage:", e);
            return [];
        }
    };

    // Salva os dados no localStorage
    const _saveData = (data) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error("Erro ao salvar dados no localStorage:", e);
        }
    };

    // Métodos públicos para manipulação dos dados
    return {
        /**
         * Adiciona uma nova pessoa ao armazenamento.
         * @param {object} person
         */
        addPerson(person) {
            const people = _loadData();
            people.push(person.toJSON());
            _saveData(people);
            console.log('[StorageService] Pessoa adicionada:', person);
        },

        /**
         * Recupera todas as pessoas armazenadas.
         * @returns {Array<object>}
         */
        getAllPeople() {
            const people = _loadData();
            console.log(`[StorageService] Recuperando ${people.length} pessoas.`);
            return people;
        },

        /**
         * Recupera uma pessoa pelo seu ID.
         * @param {string} id
         * @returns {object|undefined}
         */
        getPersonById(id) {
            const person = _loadData().find(p => p.id === id);
            console.log('[StorageService] Pessoa recuperada por ID:', person);
            return person;
        },

        /**
         * Deleta uma pessoa pelo seu ID.
         * @param {string} id
         * @returns {boolean}
         */
        deletePerson(id) {
            const people = _loadData();
            const filtered = people.filter(p => p.id !== id);
            _saveData(filtered);
            const deleted = filtered.length < people.length;
            console.log(`[StorageService] Pessoa com id ${id} ${deleted ? 'excluída' : 'não encontrada'}.`);
            return deleted;
        }
    };
})();