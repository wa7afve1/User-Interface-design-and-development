import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@consta/uikit/Button";
import { TextField } from "@consta/uikit/TextField";
import DoneCounter from "../components/DoneCounter";

const initial = [
  { id: 1, title: "Открыть портал", status: "done" },
  { id: 2, title: "Сверить пятёрки за семестр", status: "todo" },
];

function TaskCard({ task }) {
  return <article>{task.title}<b>{task.status === "done" ? "Готово" : "Открыто"}</b></article>;
}

function TaskList({ tasks }) {
  return tasks.map(task => <TaskCard task={task} key={task.id} />);
}

export default function Practice() {
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(false);
  function mark(id, status) {
    setTasks(rows => rows.map(row => row.id === id ? { ...row, status } : row));
  }
  function submit(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    setTasks(rows => [...rows, { id: rows.length + 1, title: text, status: "todo" }]);
    setTitle("");
  }
  return <>
    <Link to="/">← В профиль</Link>
    <h1>Трекер задач</h1>
    <section>
      <DoneCounter tasks={tasks} onDone={mark} disabled={false} />
      <p><Button size="s" view="secondary" onClick={()=>setOnlyOpen(!onlyOpen)}
        label={onlyOpen ? "Все задачи" : "Только открытые"}/></p>
      <TaskList tasks={onlyOpen ? tasks.filter(t => t.status !== "done") : tasks} />
    </section>
    <form onSubmit={submit}>
      <TextField label="Название" value={title} onChange={v=>setTitle(v ?? "")}/>
      <Button type="submit" disabled={!title.trim()} label="Добавить"/>
      <small>Здесь задачи хранятся до обновления страницы. Для сохранения на сервере откройте раздел «Задачи».</small>
    </form>
  </>;
}
