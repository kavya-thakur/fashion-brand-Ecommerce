const cartModel = require("../models/cart.model");
const jwt = require("jsonwebtoken");

async function addToCart(req, res) {
  try {
    console.log("BODY:", req.body);
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized user",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const { productId, quantity = 1, size } = req.body;

    if (!productId || !size) {
      return res.status(400).json({
        message: "Product ID and size are required",
      });
    }

    let cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      cart = await cartModel.create({
        user: userId,
        items: [{ product: productId, quantity, size }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId && item.size === size,
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity, size });
      }

      await cart.save();
    }

    const updatedCart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");

    res.status(200).json({
      message: "Cart updated successfully",
      cart: updatedCart,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}
async function fetchCart(req, res) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "unauthorized user" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;
    const cart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");
    res.status(200).json({
      message: "product fetched succesffuly",
      cart,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "soemthing went wrong" });
  }
}
async function updateCart(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized user",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const { id } = req.params;
    const { quantity, size } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    const cart = await cartModel.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === id && item.size === size,
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart",
      });
    }

    item.quantity = quantity;

    await cart.save();

    // 🔥 THIS IS THE FIX
    const updatedCart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");

    res.status(200).json({
      message: "Cart updated successfully",
      cart: updatedCart,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}
async function deleteCartItem(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized user",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const { id } = req.params;
    const { size } = req.body;

    if (!id) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    // 🔥 remove item

    await cartModel.findOneAndUpdate(
      { user: userId },
      {
        $pull: {
          items: {
            product: id,
            size: size, // ✅ important
          },
        },
      },
    );

    // 🔥 THIS IS THE FIX
    const updatedCart = await cartModel
      .findOne({ user: userId })
      .populate("items.product");

    if (!updatedCart) {
      return res.status(404).json({
        message: "Cart not found",
      });
    }

    res.status(200).json({
      message: "Item removed from cart successfully",
      cart: updatedCart,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}
async function clearCart(req, res) {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized - No token",
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const cart = await cartModel.findOne({ user: decoded.id });

    if (!cart) {
      return res.status(200).json({
        message: "Cart already empty",
      });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({
      message: "Cart cleared successfully",
    });
  } catch (err) {
    console.error("❌ Clear Cart Error:", err); // 🔥 THIS WILL SHOW REAL ISSUE

    res.status(500).json({
      message: "Failed to clear cart",
    });
  }
}
module.exports = {
  addToCart,
  fetchCart,
  updateCart,
  deleteCartItem,
  clearCart,
};
