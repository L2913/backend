const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/shoestore')
  .then(() => {
    console.log("MongoDB connected");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch(err => console.log(err));


app.get('/add-test', async (req, res) => {
  try {
    await Product.insertMany([
      { name: "Samba OG", price: 6000, image: "https://via.placeholder.com/150" },
      { name: "Ultraboost 22", price: 9000, image: "https://via.placeholder.com/150" },
      { name: "Nike Air Force 1", price: 7000, image: "https://via.placeholder.com/150" }
    ]);

    res.send("Test products added!");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error inserting products");
  }
});

const Product = mongoose.model('Product', {
  name: String,
  price: Number,
  image: String
});

app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post('/products', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.listen(5000, () => console.log('Backend running on port 5000'));