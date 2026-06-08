import { Router } from 'express';
import Pedido from '../models/Pedido.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pedidos', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = await Pedido.create(req.body);
    res.status(201).json({ message: 'Pedido cargado', data: nuevo });
  } catch (error) {
    res.status(400).json({ message: 'Error al crear pedido', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) return res.status(404).json({ message: 'Pedido no encontrado' });
    await pedido.update(req.body);
    res.json({ message: 'Pedido modificado', data: pedido });
  } catch (error) {
    res.status(400).json({ message: 'Error al modificar', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) return res.status(404).json({ message: 'Pedido no encontrado' });
    await pedido.destroy();
    res.json({ message: 'Pedido eliminado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al borrar pedido', error: error.message });
  }
});

export default router;