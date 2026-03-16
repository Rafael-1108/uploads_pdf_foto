import express from 'express';
import * as controller from '../controllers/alunoController.js';

const router = express.Router();

router.post('/pdf', controller.criar);
router.get('/pdf', controller.buscarTodos);
router.get('/:id/pdf', controller.buscarPorId);
router.put('/:id/pdf', controller.atualizar);
router.delete('/:id/pdf', controller.deletar);

export default router;
