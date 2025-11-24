import React, { useState, useCallback } from "react";
import styles from "./AddTodoForm.module.scss";

const AddTodoForm = React.memo(({ onAdd }) => {
    const [inputValue, setInputValue] = useState("");
    const handleChange = useCallback((e) => {
        setInputValue(e.target.value);
    }, []);
    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        const trimmedValue = inputValue.trim();

        if (trimmedValue === "") {
            alert("Введите название задачи!");
            return;
        }

        onAdd(trimmedValue);
        setInputValue("");
    }, [inputValue, onAdd]);

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                type="text"
                className={styles.input}
                placeholder="Введите новую задачу..."
                value={inputValue}
                onChange={handleChange}
                maxLength={100}
            />
            <button
                type="submit"
                className={styles.button}
            >
                Добавить
            </button>
        </form>
    );
});

AddTodoForm.displayName = "AddTodoForm";

export default AddTodoForm;