import express from 'express';
import sequelize, { testConnection } from './config/db.js';

import productoRoutes from './routes/productoRoutes.js';
import categoriaRoutes from './routes/categoriaRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import pedidoRoutes from './routes/pedidoRoutes.js';
import usuarioAdminRoutes from './routes/usuarioAdminRoutes.js';

const app = express();

app.use(express.json());

app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/admins', usuarioAdminRoutes);

const PORT = process.env.PORT || 3000;

const arrancarServidor = async () => {
  try {
    await testConnection();
    await sequelize.sync({ force: false });
    console.log('Tablas de Patitas sincronizadas con éxito en MySQL.');
    
    app.listen(PORT, () => {
      console.log(`Servidor corriendo correctamente en el puerto: ${PORT}`);
    });
  } catch (error) {
    console.error('Error crítico al iniciar el backend:', error.message);
  }
};

arrancarServidor();

export default app;