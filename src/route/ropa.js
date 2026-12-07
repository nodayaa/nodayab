import express from 'express';
const router = express.Router();

import {getRopa, getDetalleRopa, postRopa, deleteRopa, putRopa} from "../controller/ropa.js";

router.get('/ropa', getRopa);
router.get('/ropa/:id', getDetalleRopa);
router.post('/ropa', postRopa);
router.delete('/ropa/:id', deleteRopa);
router.put('/ropa/:id', putRopa);

export {
    router
};