import { useLoaderData, useParams, useNavigate } from "react-router-dom"
import { useCartStore } from "../store/cartStore"


export default function ProductsDetail() {
    const post = useLoaderData();
    const {id} = useParams();
    const navigate = useNavigate();
    const addToCart = useCartStore((state) => state.addToCart);
    console.log(post);


    return (
        <div style={{ maxWidth: 400, margin: '24px auto', border: '1px solid #e5e4e7', borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <img src={post.thumbnail} alt={post.title} style={{ width: '100%', height: 260, objectFit: 'cover' }} />
            <div style={{ padding: 20, textAlign: 'left' }}>
                <p style={{ fontWeight: 600, fontSize: 18, margin: '0 0 8px' }}>{post.title}</p>
                <p style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px' }}>${post.price}</p>
                <p style={{ color: '#6b6375', margin: '0 0 20px' }}>{post.description}</p>
                <button onClick={() => addToCart(post)} style={{ width: '100%', padding: '10px 0', background: '#aa3bff', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16, cursor: 'pointer', marginBottom: 8 }}>
                    Add to Cart
                </button>
                <button onClick={() => navigate('/products')} style={{ width: '100%', padding: '10px 0', background: '#fff', color: '#aa3bff', border: '2px solid #aa3bff', borderRadius: 8, fontSize: 16, cursor: 'pointer' }}>
                    Back to Products
                </button>
            </div>
        </div>
    )

}