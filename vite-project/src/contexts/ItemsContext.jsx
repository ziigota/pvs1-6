import { createContext, useContext, useState, useEffect, useCallback } from "react";

const ItemsContext = createContext(null);

export const useItems = () => {
    const context = useContext(ItemsContext);
    if (!context) {
        throw new Error("useItems должен использоваться внутри ItemsProvider");
    }
    return context;
};

export const ItemsProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [status, setStatus] = useState("idle");

    useEffect(() => {
        const fetchData = async () => {
            setStatus("loading");
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
                const data = await response.json();
                setItems(data);
                setStatus("idle");
            } catch (e) {
                console.error(e);
                setStatus("error");
            }
        };
        fetchData();
    }, []);

    // useCallback мемоизирует функцию toggleDone
    // Она не будет пересоздаваться при каждом рендере
    const toggleDone = useCallback((id) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }, []); // Нет зависимостей, т.к. используем функциональный setState

    // useCallback для добавления новой задачи
    const addItem = useCallback((title) => {
        const newItem = {
            id: Date.now(), // Уникальный ID на основе времени
            title: title,
            completed: false,
            userId: 1
        };
        setItems((prev) => [newItem, ...prev]); // Добавляем в начало списка
    }, []);

    useEffect(() => {
        console.log("Текущее состояние массива:", items);
    }, [items]);

    return (
        <ItemsContext.Provider value={{ items, status, toggleDone, addItem }}>
            {children}
        </ItemsContext.Provider>
    );
};
