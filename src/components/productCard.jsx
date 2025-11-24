import "./productCard.css"
export default function ProductCard({name, price,image}){

    return (
        <div className = "productCard">
            <h1>{name}</h1>
            <p>Price: {price}</p>
            <img 
                className = "productImage" 
                src = {image}
            />
            <button>Add to Cart</button >          
        </div>

    )
}