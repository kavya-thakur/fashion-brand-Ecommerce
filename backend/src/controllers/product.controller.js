const productModel = require("../models/product.model");

// GET /products?gender=men&page=1&limit=10
async function fetchProducts(req, res) {
  try {
    const {
      gender,
      category,
      minPrice,
      maxPrice,
      page = 1,
      limit = 26,
    } = req.query;

    const filter = {};

    // gender filter
    if (gender) {
      filter.gender = { $regex: `^${gender}$`, $options: "i" };
    }

    // ✅ FIXED category filter
    if (category) {
      const categories = category.split(",");

      filter.category = {
        $in: categories.map((c) => new RegExp(`^${c}$`, "i")),
      };
    }

    // ✅ price filter (you were missing this)
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) filter.price.$gte = Number(minPrice);

      if (maxPrice && maxPrice !== "Infinity") {
        filter.price.$lte = Number(maxPrice);
      }
    }

    const skip = (page - 1) * limit;

    const products = await productModel
      .find(filter)
      .skip(skip)
      .limit(Number(limit));

    const total = await productModel.countDocuments(filter);

    res.status(200).json({
      message: "Products fetched successfully",
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
}
//FETCH PRODUCT BY ID
async function singleProduct(req, res) {
  try {
    const { id } = req.params;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Single product fetched successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
}

// POST /products
async function createProduct(req, res) {
  try {
    const { title, price, rating, image, description, gender, category } =
      req.body;

    if (!title || !price || !image) {
      return res.status(400).json({
        message: "Title, price and image are required",
      });
    }

    const product = await productModel.create({
      title,
      price,
      rating,
      image,
      description,
      gender,
      category,
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.log(error);
  }
}

//PATCH
async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const updatedProduct = await productModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "product udpated successfully",
      updatedProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "product not found " });
  }
}

//DELETE
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const deletedProduct = await productModel.findByIdAndDelete(id);
    res
      .status(200)
      .json({ message: "product deleted successfully", deletedProduct });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "product not found" });
  }
}
//SEARCH PRODUCT
async function searchProducts(req, res) {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.json({ products: [] });
    }

    const products = await productModel
      .find({
        title: { $regex: q, $options: "i" }, // 🔥 matches your schema (title)
      })
      .limit(20);

    res.status(200).json({ products });
  } catch (error) {
    console.log("❌ SEARCH ERROR:", error);
    res.status(500).json({
      message: "Search failed",
    });
  }
}
module.exports = {
  fetchProducts,
  createProduct,
  singleProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
};
