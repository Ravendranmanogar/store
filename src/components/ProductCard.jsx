import { useState } from "react";
const ProductCard = ({ title, price }) => {
  const [quantity,setQuantity]=useState(0);
  const [isDiscounted,setIsDiscounted]=useState(false);
  
  const handleAdd = () => {
    setQuantity(quantity+1);
  };

  const applyCoupon = () =>{
    setIsDiscounted(!isDiscounted);
  }
  //,backgroundColor:"white"
  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', margin: '10px', borderRadius: '8px',display:"flex",
        flexDirection:"column",width:'250px',alignItems:"center",boxShadow: '0 4px 8px rgba(0,0,0,0.1)'}}>
            
        <h2 style={{margin:'10px 0',fontSize:'20px',textAlign:'center'}}>{title}</h2>
        <div style={{width:'100px',justifyContent:'space-between',textAlign:'center'}}>
            <p style={{color:'green',fontWeight:'bold'}}>Price: ${isDiscounted ? 20 : price}</p>
            <p> Quantity: <strong>{quantity}</strong></p>
        </div> 
        <div style={{display:'flex',fontSize:'14px'}}>
            <button onClick={handleAdd}>
            Add to Cart</button>
        
        <button onClick={applyCoupon} style={{marginLeft: '10px'}}>{isDiscounted ? "Remove Coupon" : "Apply Coupon"}</button>
        </div>
        
            
      
    </div>
  ); // Returns UI Elements
}

export default ProductCard;