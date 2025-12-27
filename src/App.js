import React, { useState, useEffect } from 'react';
import './App.css';
import axios from "axios";
import MD5 from "crypto-js/md5"
import Order from './order.js';
import Payment from './payment.js';
const {sign, decode, verify} = require("jsonwebtoken")
function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userProfile, setUserProfile] = useState({ name: "" });

  const [hidelogin, sethidelogin] = useState(false)
  const [currentOrderId, setCurrentOrderId]= useState(0)


  const setCurrentOrder=(orderid)=> {
    console.log("orderid is calling",orderid)
    setCurrentOrderId(orderid)
    console.log("set order is calling",orderid)
  }
useEffect(()=> {
console.log(currentOrderId)
},[])

  const fetchUserProfile = (userId) => {
    console.log("start of the project")
    let config = {
      method: 'get',
      maxBodyLength: Infinity,
      url: `http://localhost:3001/users/${userId}`,
      headers: {}
    };

    return axios.request(config)
  }

  const login = () => {
    const payload ={username,password}
    const token = sign(payload,"Ilovemyself")
    

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'http://localhost:3001/login',
      headers: {
        'Content-Type': 'application/json',
        'Authorization' : `Bearer ${token}`
      },
      data: data
    };

    return axios.post("/login")
     
  }

  const handleSubmit = (e) => {
    e.preventDefault();// prevents page reload
    console.log("Username:", username);
    console.log("Password:", password);

    login().then((response) => {
      console.log("made call to backend", response)
      //const output = JSON.stringify(response.data);
      if (response.data) {
        fetchUserProfile(username).then(response => {
          console.log(response.data)
          setUserProfile(response.data)

          sethidelogin(true)

        })
      }
      else {
        alert("check username and password")
      }
    })
      .catch((error) => {
        console.log(error);
        alert("Invalid username or password")
      });

    
    //   // You can add API call or authentication logic here

  };

  return (
    <div className="App">
      <header className="App-header">
        {!hidelogin ?
          <>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>   
              <div>
                <label>Username: </label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginTop: "10px" }}>
                <label>Password: </label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" style={{ marginTop: "15px" }}>
                Submit
              </button>
            </form>
          </>
          : (<>
            {/* <h1>Welcome, {userProfile.name}!</h1>
            <p><strong>Address:</strong> {userProfile.address}</p>
            <p><strong>Email:</strong> {userProfile.email}</p> */}
            
              <Order setOrderId={setCurrentOrder} userId={username}>

              </Order>
            <Payment orderId ={currentOrderId}>

            </Payment>
            
          </> 
          )}
      </header>
    </div>

  );
}
export default App;
