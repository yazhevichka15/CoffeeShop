import storeItems from "../data/items.json";
import { StoreItem } from "../components/StoreItem/StoreItem";
import "../index.css";

export function Store() {
    return (
        <div className="storePage">
            <h1 className="storeTitle">Каталог</h1>
            <div className="store">
                {storeItems.map((item) => (
                    <StoreItem {...item} />
                ))}
            </div>
        </div>
    );
}
