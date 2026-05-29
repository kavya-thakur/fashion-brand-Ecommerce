const productModel = require("../models/product.model");
const mongoose = require("mongoose");
// GET /products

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

    if (gender) {
      filter.gender = gender.toLowerCase();
    }

    if (category) {
      filter.category = {
        $in: category.split(",").map((c) => c.toLowerCase()),
      };
    }

    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice && maxPrice !== "Infinity") {
        filter.price.$lte = Number(maxPrice);
      }
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      productModel
        .find(filter)
        .select("title price image rating category gender")
        .skip(skip)
        .limit(Number(limit))
        .lean(),

      productModel.countDocuments(filter),
    ]);

    res.status(200).json({
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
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
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }
    const product = await productModel.findById(id).lean();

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
      return res.status(200).json({
        products: [],
      });
    }

    const searchText = q.trim();

    const products = await productModel
      .find({
        title: {
          $regex: searchText,
          $options: "i",
        },
      })
      .select("title price image rating category")
      .limit(10)
      .lean();

    res.status(200).json({
      products,
    });
  } catch (error) {
    console.log("SEARCH ERROR:", error);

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
