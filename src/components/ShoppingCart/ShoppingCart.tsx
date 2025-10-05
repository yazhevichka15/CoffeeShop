import { useShoppingCart } from "../../context/ShoppingCartContext";
import styles from "./ShoppingCart.module.css";
import { CartItem } from "../CartItem/CartItem";
import { formatCurrency } from "../../utilities/formatCurrency";
import storeItems from "../../data/items.json";

type ShoppingCartProps = {
    isOpen: boolean;
};

export function ShoppingCart({ isOpen }: ShoppingCartProps) {
    const { closeCart, cartItems } = useShoppingCart();

    if (!isOpen) return null;

    const totalAmount = cartItems.reduce((total, cartItem) => {
        const item = storeItems.find((i) => i.id === cartItem.id);
        return total + (item?.price || 0) * cartItem.quantity;
    }, 0);

    return (
        <div className={`${styles.overlay} ${isOpen ? styles.show : ""}`}>
            <div className={styles.cartPanel}>
                <div className={styles.cartHeader}>
                    <h2 className={styles.cartTitle}>Корзина</h2>
                    <button className={styles.closeButton} onClick={closeCart}>
                        ×
                    </button>
                </div>
                <div className={styles.cartBody}>
                    <div className={styles.cartItems}>
                        {cartItems.map((item) => (
                            <CartItem key={item.id} {...item} />
                        ))}
                    </div>
                    <div className={styles.cartTotal}>
                        <span className={styles.totalLabel}>Всего:</span>
                        <span className={styles.totalAmount}>{formatCurrency(totalAmount)}</span>
                    </div>
                </div>
            </div>
            <div className={styles.backdrop} onClick={closeCart}></div>
        </div>
    );
}
