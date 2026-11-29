
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
    const { id } = useParams();

    return (
        <div>
            <h2>Детали товара</h2>
            <p>ID товара: {id}</p>
            <Link to="/products">Вернуться к товарам</Link>
        </div>
    );
};

export default ProductDetail;
