import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const UsuarioAdmin = sequelize.define('UsuarioAdmin', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  email: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true });

export default UsuarioAdmin;