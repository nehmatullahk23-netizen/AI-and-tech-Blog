import { Router } from 'express';
import { createCategory, deleteCategory, getCategories } from '../controllers/categoryController.js';

const router = Router();
router.route('/').get(getCategories).post(createCategory);
router.route('/:id').delete(deleteCategory);

export default router;
