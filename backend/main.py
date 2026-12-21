from fastapi import FastAPI,Query
from models import product,order,order_item
from fastapi.middleware.cors import CORSMiddleware
from typing import Annotated

app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

order_history = []
count = 0
products = [
    product(id= 1,name="baggy jeans",description="large jeans for men",price=15000,quantity=10,image_location="../img/baggy-jeans.jpg"),
    product(id= 2,name="pant chain",description="silver plated pant chain",price=4000,quantity=15,image_location="../img/pant-chain.jpg"),
    product(id= 3,name="cargo pants",description="unisex stylistic trousers",price=20000,quantity=10,image_location="../img/cargo-pants.jpg"),
    product(id= 4,name="t-shirts",description="plain single colored t-shirts",price=5000,quantity=40,image_location="../img/t-shirt.jpg"),
    product(id= 5,name="baggy jorts",description="big jean shorts",price=10000,quantity=12,image_location="../img/baggy-jorts.jpg"),
    product(id=6,name="wave cap",description="cap for peolple on short hair",price=3000,quantity=30,image_location="../img/skull_cap.jpg"),
    product(id=7,name="NB 1000",description="New Balance shoes model 1000",price=45000,quantity=10,image_location="../img/NB-1000.jpg"),
    product(id=8,name="Timberland",description="stylised big shoes",price=150000,quantity=5,image_location="../img/timberland.jpg"),
    product(id=9,name="baggy black pants",description="big and long official style pants",price=4500,quantity=20,image_location="../img/black-baggy-pants.jpg")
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

@app.post("/orders")
def add_orders(order : Annotated[order,Query()]):
    global count
    order_total = 0
    order_info = ""
   
    for i in range(len(products)):
        if products[i].id == order.item_id:
            products[i].quantity -= order.item_quantity
            count += 1
            order_total = products[i].price * order.item_quantity
            order_info = f"{order.item_quantity} {products[i].name} at {order_total} naira"

            user_order = order_item(order_id = count,order_total = order_total,
                                    order_info = order_info)
            order_history.append(user_order)
            return f"{user_order} \n order created successfully"
        else:
            continue
        
        return "{error : item not found}"

@app.get ("/orders")
def get_order_history():
    return order_history


@app.put("/products")
def update_products(product_id : int,product : product):
    for i in range(len(products)):
        if products[i].id == product_id:
            products[i] = product
            return "product added successfully"
    return "product not found"
    
'''@app.delete("/products")
def delete_product(product_id : int):
    for i in range(len(products)):
        if products[i].id == product_id:
            del products[i]
            return "product deleted successfully"
    return "product not found"
'''