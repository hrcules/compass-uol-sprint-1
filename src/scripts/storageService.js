// src/js/storageService.js

/**
 * @namespace StorageService
 * @description Módulo responsável por interagir com o localStorage para armazenar e recuperar dados de pessoas.
 */
const StorageService = (() => {
    const STORAGE_KEY = 'compassPeopleData';

    // Utilitário interno para carregar e salvar dados
    const _loadData = () => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error("Erro ao carregar dados do localStorage:", e);
            return [];
        }
    };

    const _saveData = (data) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error("Erro ao salvar dados no localStorage:", e);
        }
    };

    // Métodos públicos
    return {
        /**
         * Adiciona uma nova pessoa ao armazenamento.
         * @param {object} person
         */
        addPerson(person) {
            const people = _loadData();
            people.push(person.toJSON());
            _saveData(people);
        },

        /**
         * Recupera todas as pessoas armazenadas.
         * @returns {Array<object>}
         */
        getAllPeople() {
            return _loadData();
        },

        /**
         * Recupera uma pessoa pelo seu ID.
         * @param {string} id
         * @returns {object|undefined}
         */
        getPersonById(id) {
            return _loadData().find(p => p.id === id);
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
            return filtered.length < people.length;
        }
    };
})();