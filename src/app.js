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

app.post('/ropa', async (req, res) => {
    const nombre = req.body.nombre;
    const talla = req.body.talla;
    const disponibilidad = req.body.disponibilidad;
    const precio = req.body.precio;
    const fecha_publicacion = req.body.fecha_publicacion;
    const color = req.body.color;

    const inserted = await db('ropa').insert({
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color
    });
    return res.status(201).json({
        id: inserted[0],
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color
    });
});

app.delete('/ropa/:id', async (req, res) => {
    const id = req.params.id;
    const result = await db('ropa').select('*').where({id: id}).first();
    if (result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }

    await db('ropa').del().where({id: id});

    return res.status(204).end();
});

app.put('/ropa/:id', async (req, res) => {
    const id = req.params.id;
    const result = await db('ropa').select('*').where({id: id}).first();

    if(result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }

    const nombre = req.body.nombre;
    const talla = req.body.talla;
    const disponibilidad = req.body.disponibilidad;
    const precio = req.body.precio;
    const fecha_publicacion = req.body.fecha_publicacion;
    const color = req.body.color;

    await db('ropa').update( {
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color
    }).where({id: id});

    return res.status(200).json({
        id: id,
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color
    });
});

// Arrancar la aplicacion
app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});
