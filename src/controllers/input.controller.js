import User from "../models/UserModel.js";
import Product from "../models/ProductsModel.js";
import Order from "../models/OrderModel.js";


// INSERT USERS
export async function insertUsers(req, res) {
    try {
        const users = req.body;

        const result = await User.insertMany(users);

        res.status(201).json({
            success: true,
            message: "Users inserted successfully",
            count: result.length,
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


// INSERT PRODUCTS
export async function insertProducts(req, res) {
    try {
        const products = req.body;

        const result = await Product.insertMany(products);

        res.status(201).json({
            success: true,
            message: "Products inserted successfully",
            count: result.length,
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


// INSERT ORDERS
export async function insertOrders(req, res) {
    try {
        const orders = req.body;

        const result = await Order.insertMany(orders);

        res.status(201).json({
            success: true,
            message: "Orders inserted successfully",
            count: result.length,
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}