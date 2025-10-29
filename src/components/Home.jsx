import React from 'react'
import  './Home.css'
export default function Home() {

  function  showSignin(){
    let popup=document.getElementsByName("popup")
    popup.style.display="block"
  }

  return (
    <div className='home-page' >

    


    <div className='home-image'>
      <img src='src/assets/homeimg.jpg' alt='not found' className='imagemain'></img>

    </div>
    <div className='product-types'>
      <div className='type1'>
        <div className='heading'><h1>Electronics</h1></div>
        <img src='src/assets/electronics-home.jpeg' alt='not found' className='e1'></img>
      </div>
      <div className='type2'>
      <div className='heading'><h1>Fashion</h1></div>
      <img src='src/assets/fashion.jpg' alt='not found' className='e1'></img>
      </div>
      <div className='type3'>
      <div className='heading'><h1>Foot Wear</h1></div>
        <img src='src/assets/electronics-home.jpeg' alt='not found' className='e1'></img>
     
      </div>
      <div className='type4'>
      <div className='heading'><h1>Sports</h1></div>
        <img src='src/assets/electronics-home.jpeg' alt='not found' className='e1'></img>
     
      </div>
      
    </div>

      
    </div>
  )
}
