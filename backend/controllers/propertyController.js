import {
  getAllProperties,
  addProperty,
  updateProperty,
  deleteProperty
} from '../models/propertyModel.js';

export function listProperties(req, res) {
  res.json(getAllProperties());
}

export function createProperty(req, res) {
  const { title, address, status } = req.body;
  // Validação básica
  if (
    typeof title !== 'string' || title.trim().length < 3 ||
    typeof address !== 'string' || address.trim().length < 5 ||
    (status !== 'active' && status !== 'inactive')
  ) {
    return res.status(400).json({ error: 'Dados inválidos. Título mínimo 3 caracteres, endereço mínimo 5, status deve ser active ou inactive.' });
  }
  const newProperty = addProperty({ title: title.trim(), address: address.trim(), status });
  res.status(201).json(newProperty);
}

export function editProperty(req, res) {
  const id = parseInt(req.params.id);
  const { title, address, status } = req.body;
  // Validação básica (permite edição parcial)
  if (
    (title !== undefined && (typeof title !== 'string' || title.trim().length < 3)) ||
    (address !== undefined && (typeof address !== 'string' || address.trim().length < 5)) ||
    (status !== undefined && status !== 'active' && status !== 'inactive')
  ) {
    return res.status(400).json({ error: 'Dados inválidos para edição.' });
  }
  const updated = updateProperty(id, req.body);
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
}

export function removeProperty(req, res) {
  const id = parseInt(req.params.id);
  const removed = deleteProperty(id);
  if (!removed) return res.status(404).json({ error: 'Not found' });
  res.json(removed);
}
