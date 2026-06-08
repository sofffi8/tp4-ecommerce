import { Router } from 'express';
import UsuarioAdmin from '../models/UsuarioAdmin.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const admins = await UsuarioAdmin.findAll();
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const nuevo = await UsuarioAdmin.create(req.body);
    res.status(201).json({ message: 'Administrador creado', data: nuevo });
  } catch (error) {
    res.status(400).json({ message: 'Error al registrar administrador', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const admin = await UsuarioAdmin.findByPk(req.params.id);
    if (!admin) return res.status(404).json({ message: 'Admin no encontrado' });
    await admin.update(req.body);
    res.json({ message: 'Datos de administrador actualizados', data: admin });
  } catch (error) {
    res.status(400).json({ message: 'Error al modificar', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const admin = await UsuarioAdmin.findByPk(req.params.id);
    if (!admin) return res.status(404).json({ message: 'Admin no encontrado' });
    await admin.destroy();
    res.json({ message: 'Administrador eliminado del sistema' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar', error: error.message });
  }
});

export default router;