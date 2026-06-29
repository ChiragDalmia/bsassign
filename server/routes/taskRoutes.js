const express = require('express');
const { body } = require('express-validator');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

const sharedFieldRules = [
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status value'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Invalid priority value'),
];

const createValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 2 }).withMessage('Title must be at least 2 characters')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  ...sharedFieldRules,
];

const updateValidation = [
  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ min: 2 }).withMessage('Title must be at least 2 characters')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  ...sharedFieldRules,
];

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', createValidation, createTask);
router.put('/:id', updateValidation, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
