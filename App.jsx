import { useState } from "react";
import AboutUs from "./AboutUs";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
export default function App() {
 const [started,setStarted]=useState(false);
 return <main><header className="site-header"><a className="brand" href="#home">Paradise Nursery <span>✿</span></a>
 <nav><a href="#about">About Us</a><a href="#products">Plants</a><a href="#cart">Shopping Cart</a></nav></header>
 <section className="hero" id="home"><div className="hero-content"><p className="eyebrow">Grow a little happiness</p><h1>Make room for <em>green</em>.</h1>
 <p>Thoughtfully chosen plants to bring fresh energy and natural beauty into your space.</p>
 <button className="primary-button" onClick={()=>{setStarted(true);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}>Get Started</button>
 {started&&<span className="started-note">Welcome! Explore our plants below.</span>}</div></section>
 <AboutUs/><ProductList/><CartItem/><footer>© {new Date().getFullYear()} Paradise Nursery. Grow with care.</footer></main>;
}
