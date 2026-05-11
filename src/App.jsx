import { useState } from "react";
import Card from "./components/Card";
import Inacio from "./assets/Inacio.png";
import Rafael from "./assets/Rafael.png";
import Fernando from "./assets/Fernando.png";
import Counter from "./components/Counter";

const Students = [
  {
    id: 1,
    name: "Inácio",
    presenca: "",
    img: Inacio
  },
  {
    id: 2,
    name: "Rafael",
    presenca: "",
    img: Rafael
  },
  {
    id: 3,
    name: "Fernando",
    presenca: "",
    img: Fernando
  },
];

function App() {
  const [students, setStudents] = useState(Students);
  const presentes = students.filter(s => s.presenca === "Presente").length;

  function adicionarPresenca(id) {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, presenca: (s.presenca = "Presente"), presentes} : s,
    ),  
  );
  }

  function adicionarFalta(id) {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, presenca: (s.presenca = "Falta") } : s,
      ),
    );
  }

  function todosPresenca() {
    setStudents(
      students.map((s) => ({ ...s, presenca: "Presente"}))
    )
  }
  

  return (
<div className="">
  
      <Counter presentes={presentes} todosPresentes={todosPresenca} students={students.length}/>
  
      <div className="max-w-5x1 mx-auto px-4 py-8 flex flex-col">
        <div className="flex-1 w-full">
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
            {students.map((student) => (
              <Card key={student.id} students={student} presenca={() => adicionarPresenca(student.id)} falta={() => adicionarFalta(student.id )}/>
            ))}
          </div>
        </div>
      </div>
</div>
  );
}

export default App;
