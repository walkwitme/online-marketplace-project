let order_details_div = document.getElementById("order_details")
let orders;

async function get_order_details(cart_item){
    try{
        const res = await axios.post(`http://127.0.0.1:8000/orders?item_id=${cart_item.id}&item_quantity=${cart_item.quantity}`)
        return res.data
       
    }
    catch(error){console.log(error)}
}