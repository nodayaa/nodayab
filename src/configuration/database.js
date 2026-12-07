import knex from 'knex';

// Configuracion de la db
export const db = knex({
    client: 'sqlite3',
    connection: {
        filename: 'nodaya.db'
    },
    useNullAsDefault: true
});