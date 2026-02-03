import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'

export default function Login({ isAuth, setIsAuth }) {
    const [email, setEmail] = useState(null)
    const [passord, setpassord] = useState(null)
    const navigate = useNavigate()
    const send = (e) => {
        console.log("d")
        e.preventDefault()
        if (email && passord) {
            setIsAuth(true)
            navigate("/admin")
        }
    }
    return (
        isAuth == true ? (
            <Navigate to={"/"} />
        ) : (
            <div>
                <form onSubmit={send}>
                    <div>
                        <label>email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div>
                        <label>password</label>
                        <input type="password" value={passord} onChange={(e) => setpassord(e.target.value)} />
                    </div>


                    <button>login</button>
                </form>

            </div>
        )
    )
}
