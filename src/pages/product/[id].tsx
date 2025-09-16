import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import ProductCard from '../../components/ProductCard';
import { fetchProductById } from '../../lib/api'; // Assume this function fetches product data

const ProductPage = () => {
    const router = useRouter();
    const { id } = router.query;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchProductById(id)
                .then(data => {
                    setProduct(data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Error fetching product:', error);
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div>
            <ProductCard product={product} />
            {/* Add functionality to add product to cart */}
        </div>
    );
};

export default ProductPage;