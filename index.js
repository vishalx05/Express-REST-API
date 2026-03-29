
const express=require("express")
const {createProduct,fetchProducts, updateProduct, deleteProduct}=require("./modules/product")
const app=express()
app.listen(8080)

app.use(express.json())   // for raw and json type
app.use(express.urlencoded({extended:false}))  // x-www form data

app.get("/product",fetchProducts)

app.post("/product",createProduct)

app.put("/product/:id",updateProduct)

app.delete("/product/:id",deleteProduct)