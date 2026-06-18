const express = require("express");
const { products } = require("../data");

const router = express.Router();

router.get("/", (req, res) => {
  try {
    const { search, category } = req.query;
    let filteredProducts = products;
    
    if (search) {
      const lowerSearch = search.toLowerCase();
      filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(lowerSearch));
    }
    
    if (category && category !== "All") {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    res.json(filteredProducts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", (req, res) => {
  try {
    const product = products.find(p => p._id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/seed", (req, res) => {
  res.json({ message: "Using local data array. Seed not required." });
});

module.exports = router;
