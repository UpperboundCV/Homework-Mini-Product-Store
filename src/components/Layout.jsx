import { Outlet } from 'react-router'
import Nav from '../components/Nav'

export default function Layout() {
    return (
        <div>
            <header>
                <h1>
                    Mini Product Store
                </h1>
            </header>
            <Nav/>
            <hr />
            <Outlet />
        </div>
    )
}