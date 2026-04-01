const mongoose = require('mongoose');
const Product = require('./product.model');

/**
 * GET ALL (có search + pagination)
 */
async function list(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const q = req.query.q || '';

    const filter = q ? { name: { $regex: q, $options: 'i' } } : {};
    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    });
  } catch (e) {
    next(e);
  }
}

/**
 * CREATE
 */
async function create(req, res, next) {
  try {
    const payload = req.body || {};

    // Optional: basic validation example
    if (payload.price != null && typeof payload.price !== 'number') {
      return res.status(400).json({ success: false, message: 'Price must be a number' });
    }

    const created = await Product.create(payload);

    res.status(201).json({
      success: true,
      data: created
    });
  } catch (e) {
    next(e);
  }
}

/**
 * GET BY ID
 */
async function getById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (e) {
    next(e);
  }
}

/**
 * UPDATE
 */
async function update(req, res, next) {
  try {
    const { id } = req.params;
    const payload = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    // Optional: sanitize/validate payload fields here (e.g., ensure price is number)
    if (payload.price != null && typeof payload.price !== 'number') {
      return res.status(400).json({ success: false, message: 'Price must be a number' });
    }

    const updated = await Product.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
      context: 'query'
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: updated
    });
  } catch (e) {
    next(e);
  }
}

/**
 * DELETE
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid product id' });
    }

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      message: 'Deleted successfully'
    });
  } catch (e) {
    next(e);
  }
}

module.exports = {
  list,
  create,
  getById,
  update,
  remove
};
