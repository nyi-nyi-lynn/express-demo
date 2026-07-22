const express = require('express');
const PORT = 3000;

const app = express();
app.use(express.json());


const userRoute = require('./routes/user');
const procutRoute = require('./routes/product');
app.use("/users",userRoute);
app.use("/products",procutRoute);

app.listen(PORT,(req,res)=> {
    console.clear();
    console.log(`Server is running at PORT ${PORT}`)
})