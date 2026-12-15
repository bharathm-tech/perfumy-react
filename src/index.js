import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";


// Importing components
import Navbar from "./components/navbar"
import Search from "./components/search"
import Products from "./components/product"
import About from "./components/about"
import Footer from "./components/footer"
import App from "./app"


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<div> <App></App> </div>);