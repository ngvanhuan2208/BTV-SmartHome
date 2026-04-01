const express = require("express");

const authController = require("../modules/auth/auth.controller");
const productController = require("../modules/products/product.controller");

const { auth } = require("../middleware/auth");

const router = express.Router();

/**
 * HEALTH CHECK
 */
router.get("/health", (req, res) => res.json({ status: "ok" }));

/**
 * AUTH ROUTES
 */
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);

/**
 * PRODUCT ROUTES
 */

// GET ALL PRODUCTS
router.get("/products", productController.list);

// GET PRODUCT BY ID
router.get("/products/:id", productController.getById);

// CREATE PRODUCT (có thể bật auth admin)
router.post(
  "/products",
  // auth("admin"), // 👈 bật lại khi cần
  productController.create
);

// UPDATE PRODUCT
router.put(
  "/products/:id",
  // auth("admin"), // 👈 bật lại khi cần
  productController.update
);

// DELETE PRODUCT
router.delete(
  "/products/:id",
  // auth("admin"), // 👈 bật lại khi cần
  productController.remove
);

module.exports = { router };