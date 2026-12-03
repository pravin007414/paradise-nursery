import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";
const products = [
 {id:1,name:"Snake Plant",category:"Air Purifying",price:18,image:"https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Monstera Deliciosa",category:"Tropical",price:28,image:"https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Peace Lily",category:"Flowering",price:22,image:"https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Golden Pothos",category:"Hanging",price:16,image:"https://images.unsplash.com/photo-1600411832986-5a4470c8b0b2?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Rubber Plant",category:"Tropical",price:25,image:"https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Aloe Vera",category:"Air Purifying",price:14,image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80"}
];
export default function ProductList() {
 const dispatch = useDispatch();
 return <section className="section" id="products"><p className="eyebrow">Our collection</p><h2>Find your perfect plant</h2>
 <div className="product-grid">{products.map(p=><article className="product-card" key={p.id}>
 <img src={p.image} alt={p.name}/><div className="product-info"><span className="category">{p.category}</span><h3>{p.name}</h3>
 <div className="product-bottom"><strong>${p.price.toFixed(2)}</strong><button onClick={()=>dispatch(addItem(p))}>Add to cart</button></div></div></article>)}</div></section>;
}
