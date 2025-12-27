import React,{useState, useEffect} from "react";
import './App.css';
import axios from "axios"
import { fetchPayment } from "./apicall";

function Payment({orderId}) {
    const [payment , setPayment] = useState([])
    useEffect(() => {
        fetchPayment(orderId)
        .then(response => {
            console.log(response)
            setPayment(response.data)
            return response

        })
        .catch(error => console.error("the server is not responding", error))
    },[orderId])



return (
    <> <h1> Payments </h1>
     <table border='1' cellPadding="12" cellSpacing='1'>
        <thead>
            <tr>
                
                <th> OrderId </th>
                <th> Bill_Price</th>
                <th> Discount </th>
                <th> Total_Price</th>
                <th> Payment_Date</th>
                <th> Mode</th>
            </tr>
        </thead>

        <tbody>
            
                <tr>
                    <td>{payment?.orderId}</td>
                    <td>{payment?.billPrice}</td>
                    <td>{payment?.discount}</td>
                    <td>{payment?.totalPrice}</td>
                    <td>{payment?.paymentDate}</td>
                    <td>{payment?.mode}</td>
                   
                </tr>

            

        </tbody>
     </table>
    </>
) 
}
export default Payment
