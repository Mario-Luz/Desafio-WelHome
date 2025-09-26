import express from 'express';
import {
  listProperties,
  createProperty,
  editProperty,
  removeProperty
} from '../controllers/propertyController.js';

const router = express.Router();

router.get('/', listProperties);
router.post('/', createProperty);
router.put('/:id', editProperty);
router.delete('/:id', removeProperty);

export default router;
