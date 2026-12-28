
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Custom error helper
const createError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// PLACE ORDER
const placeOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { shippingAddress, paymentMethod = "COD" } = req.body;

    if (!shippingAddress) {
      return res.status(400).json({
        message: "Shipping address is required",
      });
    }

    let createdOrder;

    await session.withTransaction(async () => {
      const cart = await Cart.findOne({
        user: req.user._id,
      })
        .session(session)
        .populate("items.product");

      if (!cart || cart.items.length === 0) {
        throw createError("Cart is empty", 400);
      }

      let totalAmount = 0;
      const orderItems = [];

      for (const item of cart.items) {
        const product = item.product;

        if (!product) {
          throw createError(
            "A product in your cart is no longer available",
            404
          );
        }

        // Atomically check and decrease stock
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: product._id,
            stock: { $gte: item.quantity },
          },
          {
            $inc: { stock: -item.quantity },
          },
          {
            new: true,
            session,
          }
        );

        if (!updatedProduct) {
          throw createError(
            `${product.title} is out of stock or has insufficient stock`,
            400
          );
        }

        const itemTotal = product.price * item.quantity;
        totalAmount += itemTotal;

        orderItems.push({
          product: product._id,
          quantity: item.quantity,
          price: product.price,
        });
      }

      const orders = await Order.create(
        [
          {
            user: req.user._id,
            items: orderItems,
            totalAmount,
            shippingAddress,
            paymentMethod,
          },
        ],
        { session }
      );

      createdOrder = orders[0];

      // Empty cart only after successful order creation
      await Cart.updateOne(
        { user: req.user._id },
        { $set: { items: [] } },
        { session }
      );
    });

    return res.status(201).json({
      message: "Order placed successfully",
      order: createdOrder,
    });
  } catch (error) {
    console.error("Place order error:", error);

    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to place order",
    });
  } finally {
    await session.endSession();
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.product")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.error("Get my orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

// GET ALL ORDERS - ADMIN ONLY
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "All orders fetched successfully",
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get all orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch all orders",
    });
  }
};

// GET SINGLE ORDER
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("items.product");

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    return res.status(200).json({
      message: "Order fetched successfully",
      order,
    });
  } catch (error) {
    console.error("Get order error:", error);

    return res.status(500).json({
      message: "Failed to fetch order",
    });
  }
};

// CANCEL ORDER - LOGGED IN USER
const cancelMyOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    let cancelledOrder;

    await session.withTransaction(async () => {
      const order = await Order.findOne({
        _id: req.params.id,
        user: req.user._id,
      }).session(session);

      if (!order) {
        throw createError("Order not found", 404);
      }

      if (order.orderStatus === "Cancelled") {
        throw createError("Order is already cancelled", 400);
      }

      if (order.orderStatus !== "Processing") {
        throw createError(
          "Only processing orders can be cancelled",
          400
        );
      }

      // Restore stock for every ordered product
      for (const item of order.items) {
        const product = await Product.findByIdAndUpdate(
          item.product,
          {
            $inc: { stock: item.quantity },
          },
          {
            new: true,
            session,
          }
        );

        if (!product) {
          throw createError(
            "A product could not be found while restoring stock",
            404
          );
        }
      }

      order.orderStatus = "Cancelled";

      await order.save({ session });

      cancelledOrder = order;
    });

    return res.status(200).json({
      message: "Order cancelled successfully",
      order: cancelledOrder,
    });
  } catch (error) {
    console.error("Cancel order error:", error);

    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to cancel order",
    });
  } finally {
    await session.endSession();
  }
};

// UPDATE ORDER STATUS - ADMIN ONLY
const updateOrderStatus = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    let updatedOrder;

    await session.withTransaction(async () => {
      const order = await Order.findById(req.params.id).session(
        session
      );

      if (!order) {
        throw createError("Order not found", 404);
      }

      if (order.orderStatus === "Cancelled") {
        throw createError(
          "A cancelled order cannot be reopened",
          400
        );
      }

      if (
        order.orderStatus === "Delivered" &&
        orderStatus === "Cancelled"
      ) {
        throw createError(
          "A delivered order cannot be cancelled",
          400
        );
      }

      // Restore stock when admin cancels an order
      if (orderStatus === "Cancelled") {
        for (const item of order.items) {
          const product = await Product.findByIdAndUpdate(
            item.product,
            {
              $inc: { stock: item.quantity },
            },
            {
              new: true,
              session,
            }
          );

          if (!product) {
            throw createError(
              "A product could not be found while restoring stock",
              404
            );
          }
        }
      }

      order.orderStatus = orderStatus;

      await order.save({ session });

      updatedOrder = order;
    });

    return res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return res.status(error.statusCode || 500).json({
      message: error.message || "Failed to update order status",
    });
  } finally {
    await session.endSession();
  }
};

// EXPORT FUNCTIONS
module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  cancelMyOrder,
};
