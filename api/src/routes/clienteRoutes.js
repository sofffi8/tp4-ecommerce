import { Router } from 'express';
import Cliente from '../models/Cliente.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const clientes = await Cliente.findAll();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener clientes', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = await Cliente.create(req.body);
    res.status(201).json({ message: 'Cliente registrado', data: nuevo });
  } catch (error) {
    res.status(400).json({ message: 'Error al registrar cliente', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
    await cliente.update(req.body);
    res.json({ message: 'Cliente actualizado', data: cliente });
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
    await cliente.destroy();
    res.json({ message: 'Cliente eliminado de Patitas' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar', error: error.message });
  }
});

export default router;