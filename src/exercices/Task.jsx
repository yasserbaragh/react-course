import { useEffect, useState } from "react";

export function Task() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => setTasks([...tasks, { id: Date.now(), text }]);

  return (
    <div>
      <button onClick={() => addTask("New Task")}>Add Task</button>
      {tasks.map(t => <p key={t.id}>{t.text}</p>)}
    </div>
  );
}