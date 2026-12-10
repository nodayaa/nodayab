import { db } from '../configuration/database.js';

// Operación que devuelve el listado de todas las prendas
const getListado = (async () => {
    const result = await db('ropa').select('*');
    return result;
});

// Operación que devuelve el detalle de una prenda determinada
const getDetalle = (async (id) => {
    const result = await db('ropa').select('*').where({id: id}).first();
    return result;
});

// Operación que registra una nueva prenda en la db
const register = (async (nombre, talla, disponibilidad, precio, fecha_publicacion, color, marca) => {
    const result = await db('ropa').insert({
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color,
        marca: marca
    });
    return result;
});

// Operación que modifica una prenda en la db
const update = (async (id, nombre, talla, disponibilidad, precio, fecha_publicacion, color, marca) => {
    const result = await db('ropa').where({id: id}).update({
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color,
        marca: marca
    });
    return result;
});

// Operación que elimina una prenda de la db
const remove = (async (id) => {
    const result = await db('ropa').del().where({id: id});
    return result;
});

export {
    getListado,
    getDetalle,
    register,
    update,
    remove,
};
