import express from 'express';
import * as controller from '../controllers/alunoController.js';
import { verFoto, uploadFoto } from '../controllers/fotoController.js';

const router = express.Router();

router.put('/:id/foto', verFoto);
router.delete('/:id/foto', uploadFoto);

export default router;
