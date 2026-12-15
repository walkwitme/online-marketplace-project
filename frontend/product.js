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
let products =[]
async function get_products(){
    try{
        const res = await axios.get("http://127.0.0.1:8000/products")

        res.data.forEach(item => {products.push(item)});

        } catch (error) {
        console.log(error);
    }
}
async function main(){
    await get_products()
    console.log(products)
    console.log(page_layout)
    console.log(products.length)
    for (let i =0;i<products.length;i++){
        let product_card = document.createElement('div')
        product_card.setAttribute("class","figures")
        

        let image = document.createElement('img')
        image.setAttribute("src",products[i].image_location)
        product_card.appendChild(image);
        /* console.log(image) */

        let image_caption = document.createElement('figcaption')
        image.setAttribute("class","image_caption")
        image_caption.innerText = products[i].name
        product_card.appendChild(image_caption);
        /* console.log(image_caption) */

        let item_price = document.createElement('p')
        item_price.setAttribute("class","item_price")
        item_price.innerText=products[i].price
        product_card.appendChild(item_price);
        /* console.log(item_price) */

        let add_to_cart_btn = document.createElement('button')
        add_to_cart_btn.setAttribute("id",products[i].id) 
        add_to_cart_btn.setAttribute("class","add-to-cart")
        add_to_cart_btn.innerText = "Add to Cart"
        product_card.appendChild(add_to_cart_btn);
        /* console.log(add_to_cart_btn) */

        page_layout.appendChild(product_card)

}



}
main()