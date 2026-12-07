import express from 'express';
import cors from 'cors';
import knex from 'knex';

const app = express();
app.use(cors());
app.use(express.json());

// Configuracion de la db
const db= knex({
    client: 'sqlite3',
    connection: {
        filename: 'nodaya.db'
    },
    useNullAsDefault: true
});

// CRUD
app.get('/ropa', async (req, res) => {
    const result = await db('ropa').select('*');
    return res.status(200).json(result);
});

app.get('/ropa/:id', async (req, res) => {
    const id = req.params.id;
    const result = await db('ropa').select('*').where({id: id}).first();

    if(result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }
    return res.status(200).json(result);
});

// Arrancar la aplicacion
app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});
