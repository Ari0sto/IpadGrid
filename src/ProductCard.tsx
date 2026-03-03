import React from 'react';
import styles from './ProductCard.module.css';
import type { Product } from './productsData';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className={styles.card}>
      {/* 1. Блок с картинкой */}
      <div className={styles.imageBlock}>
        <img src={product.imageUrl} alt={product.title} className={styles.image} />
      </div>

      {/* 2. Основная информация (название, цена, кнопки) */}
      <div className={styles.infoBlock}>
        <div className={styles.productName}>
          <a href="#" className={styles.titleLink}>{product.title}</a>
        </div>

        <div className={styles.priceActionsWrapper}>
          <div className={styles.priceBox}>
            <span className={styles.priceValue}>
              {product.price.toLocaleString('ru-RU')}
            </span>
            <span className={styles.currency}>грн</span>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnCart} disabled={!product.inStock}>
              Купити
            </button>
            <button className={styles.btnCredit} disabled={!product.inStock}>
              В кредит
            </button>
          </div>
        </div>
      </div>

      {/* 3. Дополнительная информация (наличие и код) - в самом низу */}
      <div className={styles.extraInfo}>
        <span className={product.inStock ? styles.inStock : styles.outOfStock}>
          {product.inStock ? 'Є в наявності' : 'Немає в наявності'}
        </span>
        <span className={styles.code}>код: {product.code.replace('SKU-', '')}</span>
      </div>
    </div>
  );
};

export default ProductCard;