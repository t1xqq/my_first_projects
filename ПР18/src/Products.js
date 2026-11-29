
import React from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
    const products = [
        { id: 1, name: 'Ноутбук' },
        { id: 2, name: 'Смартфон' },
        { id: 3, name: 'Наушники' }
    ];

    return (
        <div>
            <h2>Наши товары</h2>
            <ul>
                {products.map(product => (
                    <li key={product.id}>
                        <Link to={`/products/${product.id}`}>
                            {product.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Products;
