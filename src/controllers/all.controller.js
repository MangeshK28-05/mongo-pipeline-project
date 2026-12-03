import Order from "../models/OrderModel.js";
import Product from "../models/ProductsModel.js";
import User from "../models/UserModel.js";

export async function getUsersByCity(req, res) {
  try {
    const { city } = req.params;
    const users = await User.aggregate([
      { $match: { isActive: true, city } },
      {
        $group: {
          _id: "$city",
          userCount: { $sum: 1 },
        },
      },
      { $sort: { userCount: -1 } },
    ]);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getProductsByCategoryStats(req, res) {
  try {
    const result = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          avgPrice: { $avg: "$price" },
          totalStock: { $sum: "$stock" },
        },
      },
      { $sort: { totalProducts: -1 } },
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getOrdersByStatus(req, res) {
  try {
    const { status } = req.params;
    const orders = await Order.aggregate([
      {
        $match: { status },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);
    res.json({ count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTopCustomers(req, res) {
  try {
    const result = await Order.aggregate([
      { $match: { status: "delivered" } },
      {
        $group: {
          _id: "$user",
          totalSpent: { $sum: "$totalAmount" },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 2 },
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getTotalRevenue(req, res) {
  try {
    const result = await Order.aggregate([
      {
        $match: { status: "delivered" },
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 },
        },
      },
    ]);

    res.json(result[0] || { totalRevenue: 0, totalOrders: 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getOrderCountByStatus(req, res) {
  try {
    const result = await Order.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { count: -1 } },
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getItemsBreakdown(req, res) {
  try {
    const result = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.product",
          totalQuantitySold: { $sum: "$items.quantity" },
          totalRevenue: {
            $sum: { $multiply: ["$items.quantity", "$items.price"] },
          },
        },
      },
      { $sort: { totalRevenue: -1 } },
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
