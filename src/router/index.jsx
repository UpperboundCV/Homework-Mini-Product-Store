import { createBrowserRouter } from 'react-router';
import Layout from '../components/Layout';
import { productRoutes } from './products.router';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Cart from '../pages/Cart'


const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Home/>,
                },
                productRoutes,
                {
                    path: "/shop",
                    element: <Shop />
                },
                {
                    path: "/cart",
                    element: <Cart />
                }
            ]
        }
    ]
);

export default router