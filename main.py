from fastapi import FastAPI
from models import product 

app=FastAPI()



products = [
    product(id=1,name="baggy jeans",description="large geans for men",price=15000,quantity=10),
    product(id=2,name="wrist watch",description="gold-plated wrist watches",price=40000,quantity=5),
    product(id=3,name="cargo pants",description="unisex stylistic trousers",price=20000,quantity=10),
    product(id=4,name="t-shirts",description="plain single colored t-shirts",price=5000,quantity=40)
    ]



@app.get("/products")
def get_all_products():
    return products

@app.get("/products/{product_id}")
def get_products_by_id(product_id : int):
    for product in products:
        if product.id == product_id:
            return product
    
    
    return "product not found"

@app.post("/products")
def add_products(product : product):
    products.append(product)
    return product

@app.put("/products")
def update_products(product_id : int,product : product):
    for i in range(len(products)):
        if products[i].id == product_id:
            products[i] = product
            return "product added successfully"
    return "product not found"
    
@app.delete("/products")
def delete_product(product_id : int):
    for i in range(len(products)):
        if products[i].id == product_id:
            del products[i]
            return "product deleted successfully"
    return "product not found"