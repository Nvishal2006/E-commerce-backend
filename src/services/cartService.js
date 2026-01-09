const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

exports.getCart = async (userId) => {
    let cart = await Cart.findOne({ userId }).populate('items.productId', 'name price category');
    if (!cart) {
        cart = await Cart.create({ userId, items: [] });
    }
    return cart;
};

exports.addToCart = async (userId, productId, quantity) => {
    // Validate Product Exists
    const product = await Product.findById(productId);
    if (!product) {
        throw new Error('Product not found');
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
        cart = await Cart.create({ userId, items: [] });
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);

    if (itemIndex > -1) {
        // Product exists in cart, update quantity
        cart.items[itemIndex].quantity += quantity;
    } else {
        // Product does not exist in cart, add new item
        cart.items.push({ productId, quantity });
    }

    await cart.save();
    return cart;
};

exports.updateCartItem = async (userId, productId, quantity) => {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
        throw new Error('Cart not found');
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity = quantity;
        await cart.save();
        return cart;
    } else {
        throw new Error('Product not found in cart');
    }
};

exports.removeFromCart = async (userId, productId) => {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
        throw new Error('Cart not found');
    }

    cart.items = cart.items.filter((item) => item.productId.toString() !== productId);

    await cart.save();
    return cart;
};
