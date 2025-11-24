import TodoItem from "../TodoItem/TodoItem";
import styles from "./TodoList.module.scss";

function TodoList({ items, onToggle }) {
    return (
        <ul className={styles.list}>
            {items.map((item) => (
                <TodoItem
                    key={item.id}
                    item={item}
                    onToggle={onToggle}
                />
            ))}
        </ul>
    );
}

export default TodoList;
