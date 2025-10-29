import React from 'react'
import './items.css'

export default function Cartpage({store}) {

    var cl = JSON.parse(localStorage.getItem("cl"))

    function Amount(){
        var c = 0;
        cl.map((element)=>{
            c = c + (element.item.pcost * element.qty)
        })
        return(
            <span>
                {c}
            </span>
        )
    }

    function billing(){
        store.dispatch({"type": "page", "data": "Billing"})
    }

  return (
    <div className='card-parent'>
      <div className='card' style={{ width: "auto", padding: "40px"}}>
        <table border={1} style={{ height: "auto" }}>
            <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Product Unit Price</th>
                <th>Product Qty</th>
                <th>Product Total Price</th>
            </tr>
            {cl.map((element)=>{
                return(
                    <tr>
                         <td><img src={element.item.pimage} alt="not available" width={150} height={150} /></td>
                        <td>{element.item.pname}</td>
                        <td>{element.item.pcost}</td>
                        <td>{element.qty}</td>
                        <td className='card-price'>{element.item.pcost * element.qty}</td>
                    </tr>
                )
            })}
        </table>
        <br/><br/>
        Total Amount to Pay:
        <Amount />
        <br/><br/>
        <button onClick={billing} style={{ backgroundColor: "yellowgreen" }}> Proceed to Pay </button>
      </div>
    </div>
  )
}
