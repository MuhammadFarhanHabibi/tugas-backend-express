const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(express.json());

// Inisialisasi database SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'database.sqlite'
});

// Definisikan model Produk
const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  category: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

// Sinkronkan model dengan database
sequelize.sync();

// Endpoint untuk menampilkan semua produk
app.get('/api/products', async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

// Endpoint untuk menambah produk baru
app.post('/api/products', async (req, res) => {
  const { name, price, stock, category } = req.body;
  const newProduct = await Product.create({ name, price, stock, category });
  res.status(201).json(newProduct);
});

// Endpoint untuk mengupdate data produk berdasarkan ID
app.put('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const { price, stock } = req.body;
  const product = await Product.findByPk(id);
  if (product) {
    product.price = price;
    product.stock = stock;
    await product.save();
    res.json(product);
  } else {
    res.status(404).json({ message: 'Produk tidak ditemukan' });
  }
});

// Endpoint untuk menghapus produk berdasarkan ID
app.delete('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const product = await Product.findByPk(id);
  if (product) {
    await product.destroy();
    res.json({ message: 'Produk berhasil dihapus' });
  } else {
    res.status(404).json({ message: 'Produk tidak ditemukan' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
