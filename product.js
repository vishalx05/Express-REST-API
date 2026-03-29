const { ObjectId } = require("mongodb");

let db = null;
const mongo = require("mongodb").MongoClient;
mongo
  .connect("mongodb://localhost:27017")
  .then((client) => {
    db = client.db("wapdb");
    console.log("db connected");
  })

  .catch((error) => {
    console.log("failed to connect with database");
    console.log(error.message);
    process.exit(0);
  });

const createProduct = async (req, res) => {
  const Product = db.collection("products");
  const payload = req.body;
  await Product.insertOne(payload);
  res.status(200).json(payload);
};
const fetchProducts = async (req, res) => {
  const Product = db.collection("products");
  const products = await Product.find().toArray();
  res.status(200).json(products);
};
const updateProduct = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;

  const Product = db.collection("products");
  await Product.updateOne({ _id: new ObjectId(id) }, { $set: payload });
  res.status(200).json(payload);
};
const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const Product = db.collection("products");
  await Product.deleteOne({ _id: new ObjectId(id) });
  res.status(200).json({ message: "Product deleted" });
};
module.exports = {
  createProduct,
  fetchProducts,
  updateProduct,
  deleteProduct,
};
