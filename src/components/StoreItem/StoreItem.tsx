import { formatCurrency } from "../../utilities/formatCurrency";
import { useShoppingCart } from "../../context/ShoppingCartContext";
import styles from "./StoreItem.module.css";

type StoreItemProps = {
    id: number;
    name: string;
    price: number;
    imgUrl: string;
};

export function StoreItem({ id, name, price, imgUrl }: StoreItemProps) {
    const { getItemQuantity, increaseCartQuantity, decreaseCartQuantity, removeFromCart } =
        useShoppingCart();
    const quantity = getItemQuantity(id);

    return (
        <div className={styles.storeCard}>
            <figure className={styles.cardFigure}>
                <div className={styles.cardShape}></div>
                <img src={imgUrl} alt="Coffee card" className={styles.cardImg} />
                <figcaption className={styles.cardData}>
                    <h3 className={styles.cardName}>{name}</h3>
                    <p className={styles.cardPrice}>{formatCurrency(price)}</p>
                </figcaption>
            </figure>

            <div className={styles.cardButtons}>
                {quantity === 0 ? (
                    <button onClick={() => increaseCartQuantity(id)} className={styles.addButton}>
                        + Добавить в корзину
                    </button>
                ) : (
                    <div>
                        <div className={styles.quantityRow}>
                            <button
                                onClick={() => decreaseCartQuantity(id)}
                                className={styles.incrementButton}
                            >
                                —
                            </button>
                            <div>
                                <span className={styles.counting}>
                                    <b>{quantity}</b> шт. в корзине
                                </span>
                            </div>
                            <button
                                onClick={() => increaseCartQuantity(id)}
                                className={styles.incrementButton}
                            >
                                +
                            </button>
                        </div>
                        <button onClick={() => removeFromCart(id)} className={styles.removeButton}>
                            Удалить
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
