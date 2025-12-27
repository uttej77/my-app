import React, { useState ,useEffect} from 'react';
import './App.css';
import axios from "axios";
import { fetchOrders } from "./apicall"


function Order({userId, setOrderId}) {
const [orders, setOrders]  = useState([])
useEffect(() => {
    fetchOrders(userId)
    .then(response => {
    console.log(response)
    setOrders(response.data)
    return response
} 

)
   
    .catch(error => console.error('Error fetching data:', error));
}, []);





return (
<><h1> Order_loaded </h1>
 <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Order ID</th>
            <th>Total Price</th>
            <th>Order Date</th>
            <th>Delivery Date</th>
            <th>Order Items</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order.userId}</td>
              <td>{order.orderId}</td>
              <td>{order.totalPrice}</td>
              <td>{order.orderdate}</td>
              <td>{order.deliveryDate}</td>
              
              <td>
                {order.orderItems.join(", ")} 
                {/* OR use map if you want bullets */}
              </td>
              
              <td>
              <button onClick={()=> {console.log(order.orderId);setOrderId(order.orderId)}}> payment</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
</>
)    
}
export default Order