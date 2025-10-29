import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Signin'
import Signup from './components/Signup'
import Signin from './components/Signup'
import ResponsiveAppBar from './components/Appbar'
// import {Home,Aboutus as Contact, Aboutus} from './components/Info'
import Electronics from './components/Electronics'
import Vegetables from './components/Vegetables'
import Grossories from './components/Grossories'
import Admin from './components/Admin'
import Product from './components/Product'
import Cartpage from './components/Cartpage'
import Billing from './components/Billing'
import Error from './components/Error'
import Home from './components/Home'

function App({store}) {
 

  function Display(){
    switch(store.getState()){
      case "Signin":
        return(<div><Login store ={store} /></div>)
        case "Signup":
          return(<div><Signup/></div>)
          case "Electronics":
            if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
            return(<div><Electronics store={store}/></div>)
            else
            alert("You are not Authorized")
            case "Vegetables":
              if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
              return(<div><Vegetables store={store}/></div>)
              alert("You are not Authorized")
              case "Grossories":
                if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
              return(<div><Grossories store={store}/></div>)
                alert("You are not Authorized")
            case "Aboutus":
              return(<div><Aboutus/></div>)
              case "Contact":
                return(<div><Contact/></div>)
                case "Admin":
                return(<div><Admin/></div>)
                
                
    
        case "Product":
          if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
          return(<div><Product store={store}/></div>)
          else{
            alert("You are not Authorized")
            return(<div><Signin store={store}/></div>)
          }
          case "Cartpage":
            if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
            return(<div><Cartpage store={store}/></div>)
            else{
              alert("You are not Authorized")
              return(<div><Signin store={store}/></div>)
            }

            case "Billing":
            if(sessionStorage.getItem("role")==1 || localStorage.getItem("role")==2)
            return(<div><Billing store={store}/></div>)
            else{
              alert("You are not Authorized")
              return(<div><Signin store={store}/></div>)
            }
        }

  }

  function Cartqty(){
    return(
      <div>
       {localStorage.getItem("count")} 
      </div>
    )
  }

  function cartClick(){
    store.dispatch({"type":"page","data":"Cartpage"})
  }

  return (
    <>
    <div className="container">
      <div className='header' style={{display:"flex"}}>
    <div className='menubar' style={{width:"95%"}}>
    <ResponsiveAppBar store={store} a={10} b={"abc"}/>
     </div>
     <svg onClick={cartClick} style={{marginLeft:"2vw", height:"10vh", width:"5vw"}} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0000F5"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"/></svg>
     <Cartqty/>
     </div>
      <center>

    
    <br/><br/><br/><br/>
    
    <Display/> 
    <br/><br/><br/><br/>
    </center>
    </div>
    
    
    </>
  )
}

export default App
