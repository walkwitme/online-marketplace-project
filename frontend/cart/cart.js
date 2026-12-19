let cart_layout = document.getElementById("products_in_cart")
let checkout_btn = document.getElementById("checkout_btn")
let body = cart_layout.parentElement
let no_cart_text = document.createElement('p')
let line_break = document.createElement('br')



no_cart_text.setAttribute("id","no-cart-text")
no_cart_text.innerText = "nothing to see yet"




let product =[]
let cart = []
console.log(cart.length)
async function get_product(cart_item){
    try{
        const res = await axios.get(`http://127.0.0.1:8000/products/${cart_item}`)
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
function create_cart_card(fetched_product,quantity){
    let shopping_bag;
    let card_id;
    let card_product_id;
    let cart_card = document.createElement('div')
    cart_card.setAttribute("class","product")
    cart_card.setAttribute("id",`product_${fetched_product.id}`)

    let image_card = document.createElement('div')
    image_card.setAttribute("class","image_details")
    
    let image = document.createElement('img')
    image.setAttribute("src",`../${fetched_product.image_location}`)
    image.setAttribute("width","150")
    image.setAttribute("height","100")

    image_card.appendChild(image)

    let image_caption = document.createElement('figcaption')
    image_caption.setAttribute("class","image_caption")
    image_caption.innerText = fetched_product.name
    image_card.appendChild(image_caption)

    let image_price = document.createElement('p')
    image_price.setAttribute("class","image_price")
    image_price.innerText = fetched_product.price
    image_card.appendChild(image_price)

   

    let image_description = document.createElement('p')
    image_description.setAttribute("class","image_description")
    image_description.innerText = fetched_product.description
    image_card.appendChild(image_description)
    cart_card.appendChild(image_card)
    

    let adjust_quantity_div = document.createElement('div')
    adjust_quantity_div.setAttribute("class","adjust_quantity")

    let decrease_btn = document.createElement('button')
    decrease_btn.setAttribute("class","reduce_quantity")
    decrease_btn.innerText = "-"
    decrease_btn.addEventListener("click",function(){
        card_id = remove_from_cart.parentElement.getAttribute("id")
        card_product_id = card_id.at(-1)
        shopping_bag = JSON.parse(localStorage.getItem("cart_items"))
                const existing_product = shopping_bag.find
                                        (item => item.product_id == card_product_id)
                if (existing_product.quantity > 1){
                    existing_product.quantity -=1
                    localStorage.setItem("cart_items",JSON.stringify(shopping_bag));
                }
    })
    adjust_quantity_div.appendChild(decrease_btn)

    let item_quantity = document.createElement('p')
    item_quantity.innerText = quantity
    item_quantity.setAttribute("class","item_quantity")
    adjust_quantity_div.appendChild(item_quantity)

    
    let increase_btn = document.createElement('button')
    increase_btn.setAttribute("class","increase_quantity")
    increase_btn.innerText = "+"
    adjust_quantity_div.appendChild(increase_btn)
    cart_card.appendChild(adjust_quantity_div)
    increase_btn.addEventListener("click",function(){
        card_id = remove_from_cart.parentElement.getAttribute("id")
        card_product_id = card_id.at(-1)
        shopping_bag = JSON.parse(localStorage.getItem("cart_items"))
        console.log(shopping_bag)
                const existing_product = shopping_bag.find
                                        (item => item.product_id == card_product_id)
                existing_product.quantity +=1
                localStorage.setItem("cart_items",JSON.stringify(shopping_bag)); 
    }) 

    
    
    let remove_from_cart = document.createElement('button')
    remove_from_cart.setAttribute("class","remove_from_cart")
    remove_from_cart.innerText = "remove"
    cart_card.appendChild(remove_from_cart)
    remove_from_cart.addEventListener("click",function(){
        card_id = remove_from_cart.parentElement.getAttribute("id")
        card_product_id = card_id.at(-1)
        console.log(card_product_id)
        shopping_bag = JSON.parse(localStorage.getItem("cart_items"))
        console.log(shopping_bag)
        let index_of_product = shopping_bag.findIndex(item => item.product_id == card_product_id)
        console.log(index_of_product)
        shopping_bag.splice(index_of_product)
        console.log(shopping_bag)
        /* localStorage.setItem("cart_items",JSON.stringify(shopping_bag)) */
    })

    return cart_card
}

async function main(){
    get_cart()
    let total_price = 0

    if (cart.length == 0){
        body.appendChild(no_cart_text)
        checkout_btn.style.display = "none"
        total.style.display = "none"
    }
    else{
        no_cart_text.remove()
        for (let i = 0; i < cart.length;i++ ) {
        
            console.log(cart[i].product_id)
            product = await get_product(cart[i].product_id)
            console.log(product)
            let div = create_cart_card(product,cart[i].quantity)
            console.log(div)
            cart_layout.appendChild(div)
            
            let product_total_price = product.price * cart[i].quantity
            console.log(product_total_price)
            total_price = total_price + product_total_price
            console.log(total_price)
            
        } 
    }
     
    checkout_btn.append(
        document.createTextNode(`Checkout(${cart.length})`),
        document.createElement('br'),
        document.createTextNode(`current total : #${total_price}`)
    )
    checkout_btn.addEventListener("click",function(){
        if (cart.length != 0){
            console.log("proceed to the checkout page")
        }else{
            console.log("back to products page")
        }
    }) 


}

main()