const prisma = require('../config/database');

exports.getAllProducts = async (req, res) => {
  const data = await prisma.product.findMany();
  res.json(data);
};

exports.getProductById = async (req, res) => {
  const data = await prisma.product.findUnique({
    where: { id: Number(req.params.id) }
  });
  if (!data) return res.status(404).json({ message: 'Product tidak ditemukan' });
  res.json(data);
};

exports.createProduct = async (req, res) => {
  const data = await prisma.product.create({ data: req.body });
  res.status(201).json(data);
};

exports.updateProduct = async (req, res) => {
  const data = await prisma.product.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });
  res.json(data);
};

exports.deleteProduct = async (req, res) => {
  await prisma.product.delete({
    where: { id: Number(req.params.id) }
  });
  res.json({ message: 'Product dihapus' });
};
