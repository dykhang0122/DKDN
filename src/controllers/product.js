export const createProduct = async (req, res) => {
  try {
    console.log("Creating product...");
    res.json({ message: "Product created" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    res.json({ message: "All products" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
