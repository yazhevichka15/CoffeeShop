import { Link } from "react-router-dom";
import { useShoppingCart } from "../../context/ShoppingCartContext";
import styles from "./Navbar.module.css";

export function Navbar() {
    const { openCart, cartQuantity } = useShoppingCart();

    return (
        <nav className={styles.nav}>
            <div className={styles.links}>
                <Link to="/" className={styles.logo}>
                    CoffeeShop
                </Link>
                <Link to="/store" className={styles.navItem}>
                    Каталог
                </Link>
                <Link to="/about" className={styles.navItem}>
                    О нас
                </Link>
            </div>
            <div className={styles.navBtn}>
                <button onClick={openCart}>
                    <img src="/img/cart-icon.png" alt="Cart" />
                </button>
                {cartQuantity > 0 && <div className={styles.navCounter}>{cartQuantity}</div>}
            </div>
        </nav>
    );
}
