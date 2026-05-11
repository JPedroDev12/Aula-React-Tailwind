
function Card({students, presenca, falta}) {
    return (
      <div
        className={`flex relative justify-between border-2 p-5 m-5 rounded-2xl ${students.presenca === "Presente" ? "bg-green-300 border-green-600" : students.presenca === "Falta" ? "bg-red-300 border-red-600" : "bg-gray-200 border-gray-600"
        }`}
      >
        <div className="flex gap-2 items-center">
          <img src={students.img} alt="" className="rounded-2xl w-20 h-20" />
          <span className={`absolute top-1 left-6 font-bold ${students.presenca === "Presente" ? "text-green-600" : students.presenca === "Falta" ? "text-red-600" : "text-gray-600"}`}>{students.presenca}</span>
          <h3 className="text-bold text-gray-800 text-3xl">{students.name}</h3>
        </div>

        <div className={`flex flex-col gap-2 m-l-to-5 ${students.presenca === "Presente" ? "border-green-600" : students.presenca === "Falta" ? "border-red-600" : "border-gray-600"}`}>
          <button onClick={presenca} className="hover:bg-green-600 bg-green-500 border-2 p-2 rounded-2xl font-bold text-white border-green-800">
            Marcar Presença
          </button>

          <button
            onClick={falta}
            className="hover:bg-red-600 bg-red-500 border-2 p-2 rounded-2xl font-bold text-white border-red-800"
          >
            Marcar Falta
          </button>
        </div>
      </div>
    );
}

export default Card