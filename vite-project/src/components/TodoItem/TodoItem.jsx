import clsx from "clsx";
import styles from "./TodoItem.module.scss";

function TodoItem({ item, onToggle }) {
    return (
        <li className={styles.item}>
            <label className={styles.label}>
                <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={item.completed}
                    onChange={() => onToggle(item.id)}
                />
                <span
                    className={clsx(styles.text, {
                        [styles.completed]: item.completed
                    })}
                >
                    {item.title}
                </span>
            </label>
        </li>
    );
}

export default TodoItem;