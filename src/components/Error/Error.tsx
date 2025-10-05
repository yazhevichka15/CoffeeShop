import styles from "./Error.module.css";

export function Error() {
    return (
        <div className={styles.errorContainer}>
            <div className={styles.errorCode}>404</div>
            <p className={styles.errorMessage}>
                Приносим свои извинения, разработчик потратил все силы на изучение основ React,
                разрабатывая <a href="/store">каталог</a>. В будущем возможны доработки
            </p>
            <img src="/img/cat.png" alt="Cat with computer" className={styles.catImage} />
        </div>
    );
}
