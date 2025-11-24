import './App.css'
import ProductCard from './components/productCard'

function App() {

  return (
    <>
        <h1 className='title-bar name-bar italic-bar'>Eranda </h1>
        <ProductCard name = "Apple Ipad" price = "$499" image = "https://www.apple.com/assets-www/en_WW/ipad/01_product_tile/medium/ipad_58cedcb8b_2x.jpg"/> 
        <ProductCard name = "Apple Air" price = "$599" image = "https://www.apple.com/assets-www/en_WW/ipad/01_product_tile/medium/ipad_mini_4a65565e0_2x.jpg"/>
    </>
  )
}

export default App