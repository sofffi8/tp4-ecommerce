import { Router } from 'express';
import Producto from '../models/Producto.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = await Producto.create(req.body);
    res.status(201).json({ message: 'Producto creado', data: nuevo });
  } catch (error) {
    res.status(400).json({ message: 'Error al crear', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: 'No encontrado' });
    await producto.update(req.body);
    res.json({ message: 'Producto actualizado con éxito', data: producto });
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: 'No encontrado' });
    await producto.destroy();
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar', error: error.message });
  }
});

export default router;