import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
export default function CartItem() {
 const items = useSelector(state => state.cart.items); const dispatch = useDispatch();
 const total = items.reduce((sum,item)=>sum+item.price*item.quantity,0);
 return <section className="section cart-section" id="cart"><p className="eyebrow">Your selection</p><h2>Shopping Cart</h2>
 {items.length===0 ? <p className="empty-cart">Your cart is empty. Add a plant to get started.</p> : <>
 <div className="cart-list">{items.map(item=><article className="cart-row" key={item.id}><img src={item.image} alt={item.name}/>
 <div className="cart-details"><h3>{item.name}</h3><p>${item.price.toFixed(2)} each</p><div className="quantity-controls">
 <button onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity-1}))}>−</button><span>{item.quantity}</span>
 <button onClick={()=>dispatch(updateQuantity({id:item.id,quantity:item.quantity+1}))}>+</button>
 <button className="remove-button" onClick={()=>dispatch(removeItem(item.id))}>Remove</button></div></div><strong>${(item.price*item.quantity).toFixed(2)}</strong></article>)}</div>
 <div className="cart-total"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div></>}</section>;
}
