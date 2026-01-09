const { check, validationResult } = require('express-validator');

exports.validateProduct = [
    check('name', 'Name is required').not().isEmpty(),
    check('category', 'Category is required').not().isEmpty(),
    check('price', 'Price must be a positive number').isFloat({ min: 0.01 }),
    check('stock', 'Stock must be a non-negative integer').isInt({ min: 0 }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ success: false, errors: errors.array() });
        }
        next();
    },
];
