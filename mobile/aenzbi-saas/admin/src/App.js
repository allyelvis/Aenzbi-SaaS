import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    fetch("https://sokoni-44ef1-default-rtdb.firebaseio.com/sales.json")
      .then(res => res.json())
      .then(data => setSales(Object.values(data || {})));
  }, []);

  return (
    <div style={{padding:20}}>
      <h1>Aenzbi SaaS Dashboard</h1>
      <h3>Total Orders: {sales.length}</h3>
    </div>
  );
}

export default App;
