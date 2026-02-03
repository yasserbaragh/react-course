import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: 'Analytics Pro', category: 'Software' },
  { id: 2, name: 'Data Hub', category: 'Hardware' },
  { id: 3, name: 'Insight Tool', category: 'Software' },
];

export function Filter() {
  const [query, setQuery] = useState('');

  const filteredItems = PRODUCTS.filter(item => 
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input 
        placeholder="Search products..." 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <ul>
        {filteredItems.map(item => <li key={item.id}>{item.name} ({item.category})</li>)}
      </ul>
    </div>
  );
}