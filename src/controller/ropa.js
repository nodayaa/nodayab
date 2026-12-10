import { getListado, getDetalle, register, remove, update } from '../service/ropa.js';

const getRopa = async (req, res) => {
    const result = await getListado();

    return res.status(200).json(result);
};

const getDetalleRopa = async (req, res) => {
    const id = req.params.id;

    const result = await getDetalle(id);
    if(result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }

    return res.status(200).json(result);
};

const postRopa = async (req, res) => {
    const nombre = req.body.nombre;
    if (nombre === '' || nombre === undefined) {
        return res.status(400).json({
            error: 'Es obligatorio poner un nombre'
        });
    }
    const talla = req.body.talla;
    const disponibilidad = req.body.disponibilidad;
    const precio = req.body.precio;
    if (precio < 0) {
        return res.status(400).json({
            error: 'El precio no válido. Debe ser un número positivo'
        });
    }
    const fecha_publicacion = req.body.fecha_publicacion;
    const color = req.body.color;
    const marca = req.body.marca;
    if (marca === '' || marca === undefined) {
        return res.status(400).json({
            error: 'Es obligatorio poner una marca'
        });
    }

    const inserted = await register(nombre, talla, disponibilidad, precio, fecha_publicacion, color, marca);

    return res.status(201).json({
        id: inserted[0],
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color,
        marca: marca
    });
};

const deleteRopa = async(req, res) => {
    const id = req.params.id;
    const result = await getDetalle(id);
    if (result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }

    await remove(id);
    return res.status(204).end();
};

const putRopa = async (req, res) => {
    const id = req.params.id;
    const result = await getDetalle(id);

    if(result === undefined) {
        return res.status(404).json({
            error: 'Esa prenda no existe'
        });
    }

    const nombre = req.body.nombre;
    if (nombre === '' || nombre === undefined) {
        return res.status(400).json({
            error: 'Es obligatorio poner un nombre'
        });
    }
    const talla = req.body.talla;
    const disponibilidad = req.body.disponibilidad;
    const precio = req.body.precio;
    if (precio < 0) {
        return res.status(400).json({
            error: 'El precio no es válido. Debe ser un número positivo'
        });
    }
    const fecha_publicacion = req.body.fecha_publicacion;
    const color = req.body.color;
    const marca = req.body.marca;
    if (marca === '' || marca === undefined) {
        return res.status(400).json({
            error: 'Es obligatorio poner una marca'
        });
    }

    await update(id, nombre, talla, disponibilidad, precio, fecha_publicacion, color, marca);

    return res.status(200).json({
        id: id,
        nombre: nombre,
        talla: talla,
        disponibilidad: disponibilidad,
        precio: precio,
        fecha_publicacion: fecha_publicacion,
        color: color,
        marca: marca
    });
};

export {
    getRopa,
    getDetalleRopa,
    postRopa,
    deleteRopa,
    putRopa
};
