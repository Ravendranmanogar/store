import { useState , useEffect } from 'react'
import './App.css'
import ProductCard from './components/ProductCard.jsx'

// const productData = [
//   {id:1,title:"First",price:50},
//   {id:2,title:"Second",price:100},
//   {id:3,title:"Third",price:150},
//   {id:4,title:"E-Book",price:15},
// ]

function App(){
  const [products,setProducts] = useState([]);
  const [isLoading,setIsLoading]=useState(true);
  const [showOnlyCheap,setShowOnlyCheap]= useState(false);
  const visibleProducts = showOnlyCheap?products.filter((product)=>product.price<100):products;
  useEffect(()=>{
    console.log("Component Mounted! Fetching Data");
    setTimeout(()=>{
      const incomingData =[
        {id:1,title:"First",price:50},
        {id:2,title:"Second",price:100},
        {id:3,title:"Third",price:150},
        {id:4,title:"E-Book",price:15},
      ];
      setProducts(incomingData);
      setIsLoading(false);
      console.log("Data Loaded");
    },2000)
  }, []);

  
 
  return(
    <div>
      <h1>My SaaS Foundation</h1>
      <p>Building my unstoppable Future</p>
      
      <button onClick={()=>setShowOnlyCheap(!showOnlyCheap)} style={{ marginBottom: '20px', padding: '10px', background: showOnlyCheap ? 'green' : 'gray' }}>
        {showOnlyCheap?"show all items":"show cheap itemsonly($100)"}
      </button>
      <ProductCard title="SaaS Starter Kit" price={49} />
      <ProductCard title="Preminum Dashboard" price={99} />
      {isLoading ? (<h2 style={{color:'yellow'}}>Loading Your Products</h2>):(
        <div className='product-grid'>
          {visibleProducts.map((product)=>(
            <ProductCard 
              key={product.id}
              title={product.title}
              price={product.price}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default App


// import { useState, useEffect } from 'react'
// import './App.css'

// // 1. ProductCard: Updated to handle real images and dynamic discounts
// const ProductCard = ({ image, title, price }) => {
//   const [quantity, setQuantity] = useState(0);
//   const [isDiscounted, setIsDiscounted] = useState(false);

//   const handleAdd = () => {
//     setQuantity(quantity + 1);
//   };

//   const applyCoupon = () => {
//     setIsDiscounted(!isDiscounted);
//   }

//   return (
//     <div style={{ border: '1px solid #ddd', padding: '20px', margin: '10px', borderRadius: '8px', maxWidth: '300px' }}>
//       {/* Show the Product Image from the API */}
//       <img src={image} alt={title} style={{ height: '100px', objectFit: 'contain' }} />
      
//       <h3 style={{ fontSize: '16px', height: '40px', overflow: 'hidden' }}>{title}</h3>
      
//       {/* 50% Off Logic instead of hardcoded $20 */}
//       <p>Price: <strong>${isDiscounted ? (price / 2).toFixed(2) : price}</strong></p>
      
//       <p>Quantity: {quantity}</p>
      
//       <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
//         <button onClick={handleAdd}>Add +</button>
//         <button onClick={applyCoupon}>
//             {isDiscounted ? "Remove %" : "50% Off"}
//         </button>
//       </div>
//     </div>
//   ); 
// }

// function App() {
//   const [products, setProducts] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // 2. THE REAL API CALL
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         // "Await" means: Wait for the internet to reply before moving to the next line
//         const response = await fetch('https://fakestoreapi.com/products');
//         const data = await response.json();
        
//         // Use the first 5 items only (to keep it clean)
//         setProducts(data.slice(0, 5));
//         setIsLoading(false); // <--- FIXED: Used the setter
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         setIsLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div>
//       <h1>My SaaS Foundation</h1>
//       <p>Connected to Real Live Data 🚀</p>

//       {isLoading ? (
//         <h2 style={{ color: 'orange' }}>Loading Market Data...</h2>
//       ) : (
//         <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
//           {/* FIXED: Using 'products', not 'productData' */}
//           {products.map((product) => (
//             <ProductCard 
//               key={product.id}
//               image={product.image} // Passing the image down
//               title={product.title}
//               price={product.price}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default App