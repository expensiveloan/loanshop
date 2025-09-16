import React from 'react';
import Link from 'next/link';
import styles from '../styles/theme.css';

const Header: React.FC = () => {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <h1>Loan Shop</h1>
            </div>
            <nav className={styles.nav}>
                <ul>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/cart">Cart</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                </ul>
            </nav>
            <div className={styles.cartIcon}>
                {/* Cart icon can be added here */}
            </div>
        </header>
    );
};

export default Header;