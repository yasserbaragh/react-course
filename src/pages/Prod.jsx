import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { products } from './Products'

export default function Prod() {
    const { id } = useParams()
    const [value, setValue] = useState("")
    const [search, setSearch] = useSearchParams()

    const [filteredProd, setFilteredProd] = useState(products)
    useEffect(() => {
        const val = search.get("q")
        console.log(val)
        const prod = products.filter((p) => p.name === val)
        console.log(prod)
        setFilteredProd(prod)
    }, [search])

    const filtered = products.filter((prod) => prod.id === id)

    const sendF = (e) => {
        e.preventDefault()
        setSearch({q: value})
    }
    console.log(filtered)
    return (
        <div>
            <form onSubmit={sendF}>
                <input type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)} />
                    <button>send</button>
            </form>
            {filtered.map((p) => (
                <div>
                    <p>{p.name}</p>
                    <p>{p.description}</p>
                    <p>{p.price}</p>
                </div>
            ))}

            {filteredProd.map((p) => (
                <div>
                    <p>{p.name}</p>
                    <p>{p.description}</p>
                    <p>{p.price}</p>
                </div>
            ))}
        </div>
    )
}
