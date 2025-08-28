import React from 'react'
import Header from './header'
import Footer from './Footer'
import Cold from "../../assets/img/Cold.jpg"; 

const ProductListing = () => {
 
 
 
 
  return (




    <div>

      <Header/>
<h1>(product catalog with prices and discounts)</h1>

 <img src={Cold} style={{width:"500px", height:"550px", display:"flex"}} alt="" />
        <Footer/>
    </div>
  )
}

export default ProductListing
