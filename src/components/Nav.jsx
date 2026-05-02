import { NavLink } from "react-router";

export default function NavBar() {
    return (
        <nav>
            <NavLink to="/">Home</NavLink> |
            <NavLink to="/products">Products</NavLink> |
            <NavLink to="/shop">Shop</NavLink> |
            <NavLink to="/cart">Cart</NavLink>
        </nav>
    )
}