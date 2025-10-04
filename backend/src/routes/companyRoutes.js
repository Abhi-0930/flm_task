import express from 'express';
import * as companyController from '../controllers/companyController.js';

const router = express.Router();

// List companies
router.get('/', companyController.getCompanies);

// Create a company
router.post('/', companyController.createCompany);

// Get a single company by id
router.get('/:id', companyController.getCompanyById);

// Update a company
router.patch('/:id', companyController.updateCompany);

// Delete a company
router.delete('/:id', companyController.deleteCompany);

export default router;


