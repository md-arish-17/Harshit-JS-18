// some method
// realLife example

const cart = [
    {productId:1,productName:"mobile",price:25000},
    {productId:2,productName:"TV",price:18000},
    {productId:3,productName:"headPhone",price:7600},
    {productId:4,productName:"iphone",price:76000},


]

const detail = cart.some((cartItem)=>cartItem.price > 50000)
console.log(detail)
