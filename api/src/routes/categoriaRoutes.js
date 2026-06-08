import { Router } from 'express';
import Categoria from '../models/Categoria.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener categorías', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nueva = await Categoria.create(req.body);
    res.status(201).json({ message: 'Categoría creada', data: nueva });
  } catch (error) {
    res.status(400).json({ message: 'Error al crear', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: 'No encontrada' });
    await categoria.update(req.body);
    res.json({ message: 'Categoría actualizada', data: categoria });
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: 'No encontrada' });
    await categoria.destroy();
    res.json({ message: 'Categoría eliminada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar', error: error.message });
  }
});

export default router;