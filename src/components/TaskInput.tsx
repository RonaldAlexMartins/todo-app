import { useState } from "react";

inferface Props {
    onAdd: (title: string) => void;
}

function TaskInput({ onAdd }: Props) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) {
            onAdd(title);
            setTitle("");
        };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Nova Tarefa..."
            />
            <button type="submit">Adicionar</button>
        </form>
    );
}

export default TaskInput;