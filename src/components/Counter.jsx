function Counter({presentes, todosPresentes, students}) {
    return (
      <div className="flex justify-between bg-gray-700 items-center">
        <span className="text-white font-bold">Presentes: {presentes}/{students}</span>
      
        <button onClick={todosPresentes} className="cursor-pointer p-2 bg-green-600 border-2 border-green-800 text-white text-bold">
          Adicionar Presença a Todos
        </button>
      </div>
    );
}

export default Counter