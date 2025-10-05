import { useShoppingCart } from "../../context/ShoppingCartContext";
import styles from "./CartItem.module.css";
import storeItems from "../../data/items.json";
import { formatCurrency } from "../../utilities/formatCurrency";

type CartItemProps = {
    id: number;
    quantity: number;
};

export function CartItem({ id, quantity }: CartItemProps) {
    const { removeFromCart } = useShoppingCart();
    const item = storeItems.find((i) => i.id === id);
    if (item == null) return null;

    return (
        <div className={styles.cartItem}>
            <img src={item.imgUrl} alt="Coffee" className={styles.itemImage} />
            <div className={styles.itemInfo}>
                <div className={styles.itemName}>
                    {item.name}{" "}
                    {quantity > 1 && <span className={styles.quantity}>x{quantity}</span>}
                </div>
                <div className={styles.priceInfo}>
                    <div className={styles.unitPrice}>{formatCurrency(item.price)} за шт.</div>
                    <div className={styles.totalPrice}>{formatCurrency(item.price * quantity)}</div>
                </div>
            </div>
            <button onClick={() => removeFromCart(item.id)} className={styles.removeButton}>
                X
            </button>
        </div>
    );
}
