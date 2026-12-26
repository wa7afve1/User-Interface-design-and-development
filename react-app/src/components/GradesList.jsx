import { useGradesStore } from "../store/portal";
import { useState } from "react";
import { Button } from "@consta/uikit/Button";
export default function GradesList({ grades }) {
  const [term, setTerm] = useState(3);
  const only = useGradesStore(s=>s.excellentOnly);
  const toggle = useGradesStore(s=>s.toggleExcellent);
  const list = grades.filter((g) => g.semester === term);
  return (
    <>
      <h1>Оценки</h1>
      <nav>
        {[1, 2, 3, 4].map((n) => (
          <Button
            key={n}
            view={term === n ? "primary" : "ghost"}
            label={n + " сем."}
            onClick={() => setTerm(n)}
          />
        ))}
      </nav>
      <section>
        <small>
          Средний балл за семестр ·{" "}
          {list.length
            ? (list.reduce((a, g) => a + g.grade, 0) / list.length)
                .toFixed(2)
                .replace(".", ",")
            : "—"}
        </small>
        <p><Button size="s" view="secondary" label={only?"Все оценки":"Только пятёрки"} onClick={toggle}/></p>
        {only && !list.some(g=>g.grade===5) && <p>В этом семестре пятёрок нет</p>}
        {list.filter(g=>!only || g.grade===5).map((g) => (
          <article key={g.subject}>
            {g.subject}
            <b>{g.grade}</b>
          </article>
        ))}
      </section>
    </>
  );
}
