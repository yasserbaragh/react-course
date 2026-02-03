import React from 'react'
import { Link, Outlet } from 'react-router';
export const products = [
    { id: '1', name: 'Apple', price: 0.99, description: 'Fresh red apple' },
    { id: '2', name: 'Banana', price: 0.49, description: 'Ripe banana' },
    { id: '10', name: 'Cherry', price: 2.99, description: 'Sweet cherries' },
];

export default function Products() {

    return (
        <div>
            {products.map((prod) => (
                <Link to={`/produits/${prod.id}`}>{prod.name}</Link>
            ))}


            <Outlet />
        </div>
    )
}
