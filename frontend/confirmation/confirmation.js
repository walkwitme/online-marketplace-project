let order_details_div = document.getElementById("order_details")
let orders = [];
let cart;

async function get_order_details(cart_item){
    try{
        const res = await axios.post(`http://127.0.0.1:8000/orders?item_id=${cart_item.product_id}&item_quantity=${cart_item.quantity}`)
        return res.data
       
    }
    catch(error){console.log(error)}
}
function get_cart(){
    let stored_cart = Object.fromEntries(
    Object.entries(localStorage).map(([key, value]) => {
    try {
      return [key,JSON.parse(value)];
    } catch {
      return [key,JSON.parse(value)]; 
    }
  })
);  
    if(Object.keys(stored_cart) != 0){
        cart = stored_cart.cart_items
        console.log(cart)
    }else{
        console.log("no keys in cart")
    }
}

function create_order_details(order_list){
    let order_total = 0
    let order_id_paragraph = document.createElement('h3')
    let order_details_paragraph = document.createElement('h4')
    order_details_paragraph.innerText = "order details :"
    let order_total_paragraph = document.createElement('h4')
    order_id_paragraph.innerText =`Order id : ${order_list[0].order_id}`
    order_details_div.appendChild(order_id_paragraph)
    order_details_div.appendChild(order_details_paragraph)

    for (let i = 0;i<order_list.length;i++){
        let other_paragraphs = document.createElement('p')
        other_paragraphs.innerText = `${i+1}. ${order_list[i].order_info}`
        order_details_div.appendChild(other_paragraphs) 
        order_total = order_total + order_list[i].order_total
        console.log(order_total)
    }
    order_total_paragraph.innerText = `order total : #${order_total}`
    console.log(order_total_paragraph)
    order_details_div.appendChild(order_total_paragraph)
}
async function main(){
    get_cart()
    for (let i =0; i<cart.length;i++){
        let order = await get_order_details(cart[i])
        orders.push(order) 
        
    }
    console.log(orders)
    create_order_details(orders)
    
}
main()