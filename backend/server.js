// backend/server.js
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

// ✅ Cargar variables de entorno desde backend/.env
const envPath = path.join(__dirname, '.env');
console.log("🔍 Buscando .env en:", envPath);
console.log("📁 Existe el archivo:", fs.existsSync(envPath));

dotenv.config({ path: envPath });

console.log("📦 MONGODB_URI cargado:", process.env.MONGODB_URI);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

// ✅ Configuración de conexión MongoDB
const dbConfig = require('./config/db.js');

console.log("🧠 Valor real de process.env.MONGODB_URI:", process.env.MONGODB_URI);
console.log("🧠 Valor real de dbConfig.url:", dbConfig.url);

// 🧩 Conexión con Mongoose
mongoose.connect(dbConfig.url, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Conectado correctamente a MongoDB'))
  .catch(err => console.error('❌ Error de conexión con MongoDB:', err.message));

const app = express();

// 🧩 Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🧩 Importar rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const subcategoryRoutes = require('./routes/subcategoryRoutes');
const productRoutes = require('./routes/productRoutes');
const roleRoutes = require('./routes/roleRoutes');
const clientesRoutes = require('./routes/clientesRoutes');
const proveedorRoutes = require('./routes/proveedorRoutes');
const comprasRoutes = require('./routes/comprasRoutes');
const cotizacionRoutes = require('./routes/cotizacionRoutes');
const pedidosRoutes = require('./routes/pedidosRoutes');
const ventasRoutes = require('./routes/ventasRoutes');
const reportesRoutes = require('./routes/reportesRoutes');
const ordenCompraRoutes = require('./routes/ordenCompraRoutes');
const remisionRoutes = require('./routes/remisionRoutes');

// 🧩 Rutas principales
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subcategoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api/cotizaciones', cotizacionRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/reportes', reportesRoutes);
app.use('/api/ordenes-compra', ordenCompraRoutes);
app.use('/api/remisiones', remisionRoutes);

// 🧩 Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://54.205.137.30:${PORT}`);
});
