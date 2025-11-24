import { useMemo } from "react";
import { useItems } from "./contexts/ItemsContext";
import TodoList from "./components/TodoList/TodoList";
import AddTodoForm from "./components/AddTodoForm/AddTodoForm";
import styles from "./App.module.scss";

function App() {
    const { items, status, toggleDone, addItem } = useItems();
    const { completed, active } = useMemo(() => {
        const grouped = Object.groupBy(items, (item) =>
            item.completed ? 'completed' : 'active'
        );

        return {
            completed: grouped.completed || [],
            active: grouped.active || []
        };
    }, [items]);

    if (status === "loading") {
        return <div className={styles.message}>Загрузка...</div>;
    }

    if (status === "error") {
        return <div className={styles.error}>Ошибка при получении данных.</div>;
    }

    return (
        <div className={styles.app}>
            <h1 className={styles.title}>Список задач</h1>
            <AddTodoForm onAdd={addItem} />

            <div className={styles.container}>
                <div className={styles.section}>
                    <h2 className={styles.subtitle}>
                        Активные задачи ({active.length})
                    </h2>
                    <TodoList items={active} onToggle={toggleDone} />
                </div>

                <div className={styles.section}>
                    <h2 className={styles.subtitle}>
                        Завершенные ({completed.length})
                    </h2>
                    <TodoList items={completed} onToggle={toggleDone} />
                </div>
            </div>
        </div>
    );
}

export default App;