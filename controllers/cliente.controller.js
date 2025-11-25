const Cliente = require("../models/Cliente");
 //mostrar clientes

 exports.obtenerClientes = async (req, res) => {
    try{
        const clientes = await Cliente.find();
        res.json(clientes);
    } catch (error){
        res.status(500).json({ error: error.message });
    }
 };

 exports.crearCliente = async (req, res) => {
    try {
        const cliente = await Cliente.create(req.body);
        res.json(cliente);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
};

const updateCliente = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Cliente.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    res.json({ message: "Cliente actualizado", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar", error });
  }
};

exports.deleteCliente = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Cliente.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    res.json({ message: "Cliente eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar", error });
  }
};

module.exports = {
  obtenerClientes: exports.obtenerClientes,
  crearCliente: exports.crearCliente,
  updateCliente,
  deleteCliente: exports.deleteCliente
};