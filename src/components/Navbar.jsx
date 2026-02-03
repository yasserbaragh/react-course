import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router'

export default function Navbar({isAuth, setIsAuth}) {
    const navigate = useNavigate()
    const route = useLocation()
    console.log(route)
    return (
        <div>
            <div>
                <Link to={"/"} style={route.pathname == "/" ? {color: "red", textDecoration: "underline"}: {}}>Home</Link>
                <Link to={"/produits"} style={route.pathname == "/produits" ? {color: "red", textDecoration: "underline"}: {}}>Produits</Link>
                {isAuth == true ? (
                    <button onClick={() => setIsAuth(false)}>Logout</button>
                ): (
                    <Link to={"/login"}>Login</Link>
                )}
                <Link to={"/admin"}>Admin</Link>
            </div>

            <div>
                <button onClick={() => history.back()}>back</button>
                <button onClick={() => history.forward()}>forward</button>
            </div>

            <div>
                <button onClick={() => navigate("/produits")}>goto products</button>
            </div>
        </div>
    )
}
