let customer_name = document.getElementById("full_name")
let customer_email = document.getElementById("email")
let customer_address = document.getElementById("address")
let product_review_section = document.getElementById('product_review_section')
let no_cart_text = document.createElement('p')
let body = product_review_section.parentElement
no_cart_text.setAttribute("id","no-cart-text")
no_cart_text.innerText = "nothing to see yet,add products to your cart and see them appear here"
let cart;
let product_review_section_header = document.createElement('p')
product_review_section_header.setAttribute("class","section_header")
product_review_section_header.innerText = "product review"
product_review_section.appendChild(product_review_section_header)
let price_details_holder = document.getElementById("price_details_holder")
let submit_btn = document.querySelector(".submit_button")
let place_order_button = document.querySelector("#place_order_btn")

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
place_order_button.addEventListener("click",function(){
    window.location.href = "../confirmation/confirmation.html"
})

async function get_product(cart_item){
    try{
        const res = await axios.get(`http://127.0.0.1:8000/products/${cart_item}`)
        return res.data
       
    }
    catch(error){console.log(error)}
}


function create_product_card(fetched_product,quantity){
    let product_card = document.createElement('div')
        product_card.setAttribute("class","product_card")

    let image = document.createElement('img')
    image.setAttribute("src",`../${fetched_product.image_location}`)
    image.setAttribute("width","100")
    image.setAttribute("height","100")
    image.setAttribute("class","image")
    image.setAttribute("alt",`${fetched_product.name}`)
    product_card.appendChild(image)

    let image_caption = document.createElement('figcaption')
    image_caption.setAttribute("class","image_caption")
    image_caption.innerText = `${fetched_product.name}(${quantity})`
    product_card.appendChild(image_caption)

    let image_price = document.createElement('p')
    image_price.setAttribute("class","image_price")
    image_price.innerText = fetched_product.price
    product_card.appendChild(image_price)
    
    return product_card
}

function create_price_details_section(total_price){
    let price_details = document.createElement("div")
    price_details.setAttribute("id","price_details")
    console.log(price_details)

    let header = document.createElement("h3")
    header.innerText = "Price Details"
    price_details.appendChild(header)

    let items_total = document.createElement('p')
    items_total.innerText = `total items price : #${total_price}`
    console.log(items_total)
    price_details.appendChild(items_total) 
    console.log(price_details)

    let delivery_fee = document.createElement('p')
    delivery_fee.innerText = `delivery fee : #5000`
    console.log(delivery_fee)
    price_details.appendChild(delivery_fee)
    console.log(price_details)

    let discount = document.createElement('p')
    discount.innerText = "discount : 0%"
    price_details.appendChild(discount)

     let actual_total_price = document.createElement('p')
    actual_total_price.innerText = `Total : #${total_price + 5000}`
    price_details.appendChild(actual_total_price) 

    return price_details
}
console.log(submit_btn)
submit_btn.addEventListener("click",function(e){
    console.log(e)
    let parent = e.currentTarget.parentElement;
    console.log(parent)
    let full_name_input = parent.querySelector("#full_name")
    console.log(full_name_input)
    console.log(full_name_input.getAttribute('id'))
    console.log(full_name_input.value)
    let email_input = parent.querySelector("#email")
    let address_input = parent.querySelector("#address")
    localStorage.setItem(`customer_${full_name_input.getAttribute('id')}`,JSON.stringify(full_name_input.value))
    localStorage.setItem(`customer_${email_input.getAttribute('id')}`,JSON.stringify(email_input.value))
    localStorage.setItem(`customer_${address_input.getAttribute('id')}`,JSON.stringify(address_input.value))
}) 

async function main (){
    get_cart()
    console.log(cart.length)

    let total_price = 0

    if (cart.length == 0){
        body.appendChild(no_cart_text)
        place_order_button.style.display = "none"
    }
    else{
        no_cart_text.remove()
        for (let i = 0; i < cart.length;i++ ) {
            console.log(cart[i])
            product = await get_product(cart[i].product_id)
            console.log(product)
            let div = create_product_card(product,cart[i].quantity)
            console.log(div)
            console.log(product_review_section)
            product_review_section.appendChild(div)
         
            
            let product_total_price = product.price * cart[i].quantity
            total_price = total_price + product_total_price
            
        } 
        console.log(product_review_section)
        let div2 = create_price_details_section(total_price)
        price_details_holder.appendChild(div2)
        console.log(price_details_holder)

    }

}
main()