import { Outlet, useNavigation, useNavigate } from "react-router";


export default function ProductsLayout() {
    const navigation = useNavigation();
    console.log(navigation.state);
    const navigate = useNavigate();

    return (
        <section>
            <h2>หน้าข้อมูล Product</h2>            
            <Outlet/>
            <br />
            <button onClick={()=>navigate('/')}>กลับหน้าแรก</button>
        </section>
    )
}
