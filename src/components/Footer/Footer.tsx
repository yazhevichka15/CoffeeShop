import styles from "./Footer.module.css";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.logo}>CoffeeShop</div>
            <div>
                <p className={styles.copyright}>Разработано в учебных целях ООО "Яжевичка"</p>
            </div>
        </footer>
    );
}
