import express from "express";
import {
  insertUsers,
  insertProducts,
  insertOrders,
} from "../controllers/input.controller.js";
import {
  getUsersByCity,
  getProductsByCategoryStats,
  getOrdersByStatus,
  getTopCustomers,
  getTotalRevenue,
  getOrderCountByStatus,
  getItemsBreakdown,
} from "../controllers/all.controller.js";

const router = express.Router();

router.post("/users", insertUsers);
router.post("/products", insertProducts);
router.post("/orders", insertOrders);

router.get("/users/city/:city", getUsersByCity);
router.get("/products/category-stats", getProductsByCategoryStats);

router.get("/orders/total-revenue", getTotalRevenue);
router.get("/orders/count-by-status", getOrderCountByStatus);
router.get("/orders/items-breakdown", getItemsBreakdown);
router.get("/orders/top-customers", getTopCustomers);
router.get("/orders/status/:status", getOrdersByStatus);

export default router;
