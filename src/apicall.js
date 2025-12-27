 import axios from "axios"

  export const fetchOrders = async (userId) => {
    let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: `http://localhost:3001/orders?userId=${userId}`,
  headers: { }
};

 return axios.request(config)
}
 export const fetchPayment = async (orderId) =>{
    let config = {
  method: 'get',
  maxBodyLength: Infinity,
  url: `http://localhost:3001/payment?orderId=${orderId}`,
  headers: { }
};

 return axios.request(config)

}


