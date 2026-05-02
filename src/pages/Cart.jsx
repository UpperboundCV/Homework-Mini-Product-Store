import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

export default function Cart() {
    const items = useCartStore((state) => state.items);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const totalPrice = useCartStore((state) => state.totalPrice);
    const clearCart = useCartStore((state) => state.clearCart);
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <div style={{ padding: 24 }}>
                <h3>Cart</h3>
                <p>Your cart is empty.</p>
            </div>
        );
    }

    return (
        <div style={{ padding: 24, maxWidth: 700, margin: '0 auto' }}>
            <h3>Cart</h3>
            <table>
                <thead>
                    <tr>
                        <th style={{ textAlign: 'left' }}>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12 }}>
                                <img src={item.thumbnail} alt={item.title} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                                {item.title}
                            </td>
                            <td>${item.price}</td>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    {item.quantity}
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>
                            </td>
                            <td>${(item.price * item.quantity).toFixed(2)}</td>
                            <td>
                                <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontSize: 18 }}>✕</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => navigate('/products')} style={{ padding: '8px 20px', background: '#fff', color: '#aa3bff', border: '2px solid #aa3bff', borderRadius: 8, cursor: 'pointer' }}>
                    + Add More Items
                </button>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>Total: ${totalPrice().toFixed(2)}</p>
                    <button onClick={clearCart} style={{ padding: '8px 20px', background: '#ff4444', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }}>
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
