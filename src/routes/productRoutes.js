const express = require('express');
const router = express.Router();
const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { validateProduct } = require('../validators/productValidator');

router.route('/')
    .get(getProducts)
    .post(protect, admin, validateProduct, createProduct);

router.route('/:id')
    .get(getProductById)
    .put(protect, admin, validateProduct, updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
