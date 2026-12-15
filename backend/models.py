from pydantic import BaseModel
from typing import Optional
class product(BaseModel):
    id : int
    name : str
    description : str
    price: float
    quantity : int
    image_location : str

class order(BaseModel):
    item_id : int
    item_quantity : int
    #item2_id : Optional[int] = None
    #item2_quantity : Optional[int] = None

class order_item(BaseModel):
    order_id : int
    order_total : int
    order_info : str