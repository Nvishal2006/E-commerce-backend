const { check, validationResult } = require('express-validator');

exports.validateCart = [
    check('productId', 'Product ID is required').not().isEmpty(),
    check('quantity', 'Quantity must be greater than or equal to 1').isInt({ min: 1 }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }
        next();
    },
];
