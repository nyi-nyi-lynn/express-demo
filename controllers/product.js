let products = [
  {
    name: "T-shirt",
    price: 2000,
    color: ["red", "green,", "blue"],
  },
  {
    name: "Blouse",
    price: "3500",
    color: ["blue", "yellow", "green"],
  },
  {
    name: "Bike",
    price: 50000,
    color: ["red", "white", "black"],
  },
];

const all = (req, res) => {
  res.json({ con: true, msg: "All product", result: products });
};

const add = (req, res) => {
  let newProduct = req.body;
  if (newProduct) {
    products.push(newProduct);
    res.json({
      con: true,
      msg: "Product added Successfully",
      result: newProduct,
    });
  } else {
    res.json({ con: false, msg: "Product add fail" });
  }
};

const modify = (req, res, next) => {
  let name = req.params.name;
  let { price } = req.body;
  let findProduct = products.find((p) => p.name === name);
  if (findProduct) {
    findProduct.price = price;
    res.json({
      con: true,
      msg: "Price updated Succesful",
      result: findProduct,
    });
  } else {
    next(new Error("No Product with that name"));
  }
};

const drop = (req, res, next) => {
  let name = req.params.name;
  let findProduct = products.find((p) => p.name === name);
  if (findProduct) {
    products = products.filter((p) => p.name != name);
    res.json({ con: true, msg: "Product deleted Successful" });
  } else {
    res.json("No product with that name");
  }
};

module.exports = {
  all,
  add,
  modify,
  drop,
};
