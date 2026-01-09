const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    updateCart,
    removeFromCart
} = require('../controllers/cartController');
const { protect } = require('../middlewares/authMiddleware');
const { validateCart } = require('../validators/cartValidator');

router.use(protect); // All cart routes are protected

router.get('/', getCart);
router.post('/add', validateCart, addToCart);
router.put('/update', validateCart, updateCart);
router.delete('/remove/:productId', removeFromCart);

module.exports = router;
