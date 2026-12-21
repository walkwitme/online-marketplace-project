/*async function get_data() {
    const response = await fetch("http://127.0.0.1:8000/products");
    const data = await response.json();

    console.log( data)
    console.log( typeof data)
    console.log(Array.isArray( data))

    return data;
}
get_data().then(data => {
    products = data

    console.log( products.length)
})

console.log(Array.isArray( products))


 for (let i = 0;i < products.length;i++){
    console.log(i)
}  */
const page_layout = document.querySelector(".products-section")
const cart_btn = document.querySelector(".shopping-cart")
let products =[]
let cart = []

cart_btn.addEventListener("click",function(){
    window.location.href = "cart/cart.html"
})
async function get_products(){
    try{
        const res = await axios.get("http://127.0.0.1:8000/products")

        res.data.forEach(item => {products.push(item)});

        } catch (error) {
        console.log(error);
    }
}
function create_product_card(product){

        let product_card = document.createElement('div')
        product_card.setAttribute("class","figures")
        

        let image = document.createElement('img')
        image.setAttribute("src",product.image_location)
        image.setAttribute("width","200")
        image.setAttribute("height","200")
        product_card.appendChild(image);
        /* console.log(image) */

        let image_caption = document.createElement('figcaption')
        image.setAttribute("class","image_caption")
        image_caption.innerText = product.name
        product_card.appendChild(image_caption);
        /* console.log(image_caption) */

        let item_price = document.createElement('p')
        item_price.setAttribute("class","item_price")
        item_price.innerText=`#${product.price}`
        product_card.appendChild(item_price);
        /* console.log(item_price) */

        let add_to_cart_btn = document.createElement('button')
        add_to_cart_btn.setAttribute("id",product.id) 
        add_to_cart_btn.setAttribute("class","add-to-cart")
        add_to_cart_btn.innerText = "Add to Cart"

        add_to_cart_btn.addEventListener("click",function(){
            let product_details = {"product_id" : Number(add_to_cart_btn.getAttribute("id")),
                                    "quantity" :    1
            };
            console.log(product_details)
            cart.push(product_details)
            if (localStorage.getItem("cart_items") == null){
                localStorage.setItem("cart_items",JSON.stringify(cart));}
            else {
                cart = JSON.parse(localStorage.getItem("cart_items"))
                const existing_product = cart.find
                                        (item => item.product_id === product_details.product_id)
                if (existing_product){
                    existing_product.quantity +=1
                    localStorage.setItem("cart_items",JSON.stringify(cart));
                }else{
                    cart.push(product_details)
                    localStorage.setItem("cart_items",JSON.stringify(cart))
                }
            } 

        }
    
    )
    
        product_card.appendChild(add_to_cart_btn);
        return product_card;
}


async function main(){
    await get_products()
    console.log(products)
    console.log(page_layout)
    console.log(products.length)
    for (let i =0;i<products.length;i++){
        let div ;
        div = create_product_card(products[i])
        page_layout.appendChild(div)

    }

}
main()





 /* add_to_cart_btn.addEventListener('onclick', function(){
            let product_id = add_to_cart_btn.getAttribute("id");
            let quantity = 1;
            if (localStorage.getItem("product_id") == null){
            
                localStorage.setItem("product_id",product_id);
                localStorage.setItem("required_quantity",quantity)
            }
            else if(localStorage.getItem("product_id") == product_id){
                let required_quantity=localStorage.getItem("required_quantity")
                required_quantity++
                localStorage.setItem("quantity",required_quantity)
            }else{
                console.log("ia am ascjn")
            } */

            /* if (localStorage.getItem("cart_items") != null) */