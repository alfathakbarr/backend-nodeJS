const prisma = require('../config/database');

exports.getAllUsers = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: Number(req.params.id) }
  });
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.json(user);
};

exports.createUser = async (req, res) => {
  const user = await prisma.user.create({ data: req.body });
  res.status(201).json(user);
};

exports.updateUser = async (req, res) => {
  const user = await prisma.user.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });
  res.json(user);
};

exports.deleteUser = async (req, res) => {
  await prisma.user.delete({
    where: { id: Number(req.params.id) }
  });
  res.json({ message: 'User dihapus' });
};
