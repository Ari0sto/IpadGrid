import React from 'react';
import ProductCard from './ProductCard';
import { products } from './productsData';
import styles from './ProductGrid.module.css';

const ProductGrid = () => {
  return (
    <div className={styles.gridContainer}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;