// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// 🔥 Listen MetaMask account change → tự reload FE
if (window.ethereum) {
  window.ethereum.on("accountsChanged", (accounts) => {
    console.log("Switched to account:", accounts[0]);

    // Xóa user cũ → tránh login sai tài khoản
    localStorage.removeItem("sf_auth");

    // Reload trang để login bằng ví mới
    window.location.reload();
  });
}
