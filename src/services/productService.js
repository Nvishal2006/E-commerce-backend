const Product = require('../models/productModel');

exports.createProduct = async (productData) => {
    return await Product.create(productData);
};

exports.getProducts = async (query) => {
    let { category, min_price, max_price, sort, page, limit } = query;

    // Filtering
    let filter = {};
    if (category) filter.category = category;
    if (min_price || max_price) {
        filter.price = {};
        if (min_price) filter.price.$gte = Number(min_price);
        if (max_price) filter.price.$lte = Number(max_price);
    }

    // Sorting
    let sortOption = {};
    if (sort) {
        const parts = sort.split('_');
        sortOption[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    } else {
        sortOption.createdAt = -1;
    }

    // Pagination
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(filter)
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum);

    const total = await Product.countDocuments(filter);

    return { products, total, page: pageNum, pages: Math.ceil(total / limitNum) };
};

exports.getProductById = async (id) => {
    return await Product.findById(id);
};

exports.updateProduct = async (id, updateData) => {
    return await Product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
};

exports.deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};
