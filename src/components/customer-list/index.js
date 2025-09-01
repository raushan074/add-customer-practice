import React, { useState }  from "react";
import "./index.css";

function CustomerList() {

  const [customer ,setCustomer]=useState([])

  const [customerName,setCustomerName]=useState('')

  const addHandler =()=>{
        if(customerName.trim()!==""){
              setCustomer([...customer,customerName])
              setCustomerName('');
        }
        
    }
  


  return (
    <div className="mt-75 layout-column justify-content-center align-items-center">
      <section className="layout-row align-items-center justify-content-center">
        <input type="text" className="large" placeholder="Name" data-testid="app-input"  value={customerName} onChange={(e)=>setCustomerName(e.target.value)} />
        <button type="submit" className="ml-30" data-testid="submit-button" onClick={addHandler}>Add Customer</button>
      </section>
        
        {  customer.length>0 &&
         <ul  className="styled mt-50" data-testid="customer-list">
            {customer.map ((cust, index)=>(
                   
                <li key={index} className="slide-up-fade-in" data-testid={`list-item${index}`} >{cust}</li>
                   
            ))}
         </ul>
      }
    </div>
  );
}

export default CustomerList