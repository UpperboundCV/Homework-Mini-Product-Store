import { useState } from "react"
import { useLoaderData, useNavigation, Link } from "react-router"
import { useCartStore } from "../store/cartStore"

const PAGE_SIZE = 9

export default function ProductsPage() {
    const products = useLoaderData();
    const navigation = useNavigation();
    const [page, setPage] = useState(1);

    const items = useCartStore((state) => state.items);
    const addToCart = useCartStore((state) => state.addToCart);
    const removeFromCart = useCartStore((state) => state.removeFromCart);

    const getQuantity = (productId) =>
        items.find((item) => item.id === productId)?.quantity ?? 0;

    const totalPages = Math.ceil(products.length / PAGE_SIZE);
    const paginated = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <div style={{ padding: 24 }}>
            <h3>Products List</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {paginated.map((product) => {
                    const quantity = getQuantity(product.id);
                    return (
                        <div key={product.id} style={{ border: '1px solid #e5e4e7', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
                            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
                            <div style={{ padding: 16, textAlign: 'left', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                                <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>{product.title}</p>
                                <p style={{ margin: 0, fontWeight: 700, fontSize: 17 }}>${product.price}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto' }}>
                                    <button
                                        onClick={() => removeFromCart(product.id)}
                                        disabled={quantity === 0}
                                        style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid #e5e4e7', background: quantity === 0 ? '#f4f3ec' : '#fff', cursor: quantity === 0 ? 'not-allowed' : 'pointer', fontSize: 18, color: quantity === 0 ? '#ccc' : '#333' }}
                                    >-</button>
                                    <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 600 }}>{quantity}</span>
                                    <button
                                        onClick={() => addToCart(product)}
                                        style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid #aa3bff', background: '#aa3bff', cursor: 'pointer', fontSize: 18, color: '#fff' }}
                                    >+</button>
                                    <Link to={`/products/${product.id}`} style={{ marginLeft: 'auto' }}>
                                        <button style={{ padding: '6px 12px', background: '#fff', color: '#aa3bff', border: '2px solid #aa3bff', borderRadius: 8, fontSize: 13, cursor: 'pointer' }}>
                                            Detail
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div style={{ marginTop: 24, display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
                <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>Prev</button>
                <span>
                    {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, products.length)} of {products.length} items
                </span>
                <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>Next</button>
            </div>
        </div>
    )
}
