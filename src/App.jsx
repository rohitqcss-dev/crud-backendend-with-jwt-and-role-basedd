import { useState, useRef } from "react"

export default function App() {
  const [tasks, setTasks] = useState([])
  const [inputVal, setInputVal] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [errMsg, setErrMsg] = useState("")
  const inputRef = useRef(null)

  function handleAdd() {
    let text = inputVal.trim()
    if (text === "") {
      setErrMsg("Please enter a task.")
      inputRef.current.focus()
      return
    }
    let newTask = { id: Date.now(), text, completed: false }
    setTasks([newTask, ...tasks])
    setInputVal("")
    setErrMsg("")
  }

  function handleToggle(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id))
    alert("Task deleted successfully")
  }

  function clearDone() {
    setTasks(tasks.filter(t => !t.completed))
  }

  let visibleTasks = tasks
  if (activeFilter === "Completed") visibleTasks = tasks.filter(t => t.completed)
  else if (activeFilter === "Pending") visibleTasks = tasks.filter(t => !t.completed)

  let doneCount = tasks.filter(t => t.completed).length
  let pendingCount = tasks.filter(t => !t.completed).length

  return (
    <div className="min-h-screen bg-gray-100 flex items-start sm:items-center justify-center p-3 sm:p-6">
      <div className="w-[800px] h-[600px] bg-[white] rounded-lg p-[10px]">


        <div className="flex items-center justify-between mb-5">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            TODO<span className="text-blue-500">APP</span>
          </h1>
         
        </div>

        <div className="flex gap-2 mb-1">
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter your task..."
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value)
              if (errMsg) setErrMsg("")
            }}
            onKeyDown={(e) => { if (e.key === "Enter") handleAdd() }}
            className={`flex-1 min-w-0 border rounded-lg px-3 py-2 text-sm text-gray-700 outline-none ${
              errMsg ? "border-red-400" : "border-gray-300"
            }`}
          />
          <button
            onClick={handleAdd}
            className="bg-blue-500 active:scale-95 text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all flex-shrink-0"
          >
            Add
          </button>
        </div>

        {errMsg && <p className="text-xs text-red-500 mb-2">{errMsg}</p>}

        <div className="flex flex-wrap gap-2 mt-4 mb-3 items-center justify-between">
          <div className="flex gap-1.5 sm:gap-2 flex-wrap">
            {["All", "Pending", "Completed"].map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  activeFilter === f
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-gray-500 border-gray-300 hover:border-blue-400 hover:text-blue-500"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
         
        </div>

     
        <ul className="flex flex-col gap-2 max-h-[55vh] sm:max-h-[60vh] overflow-y-auto pr-0.5">
          {visibleTasks.length === 0 ? (
            <li className="text-center text-sm text-gray-400 py-10">
            
              No tasks here.
            </li>
          ) : (
            visibleTasks.map(task => (
              <li
                key={task.id}
                className={`flex items-center gap-2 sm:gap-3 px-3 py-2.5 rounded-lg border group transition-all ${
                  task.completed
                    ? "bg-gray-50 border-gray-200 opacity-60"
                    : "bg-white border-gray-200 hover:border-blue-300"
                }`}
              >
              
                <button
                  onClick={() => handleToggle(task.id)}
                  className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-colors ${
                    task.completed
                      ? "bg-blue-500 border-blue-500 text-white"
                      : "border-gray-300 hover:border-blue-400"
                  }`}
                >
                  {task.completed && (
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M1.5 5.5l3 3 5-5" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                <span className={`flex-1 text-sm break-words min-w-0 ${
                  task.completed ? "line-through text-gray-400" : "text-gray-700"
                }`}>
                  {task.text}
                </span>


                <button
                
                  onClick={() => handleDelete(task.id)}
                  
                  className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-1 rounded-lg"
                  title="Delete"
                 
                >
         Delete
         
                </button>
                
              </li>
              
            ))
          )}
        </ul>

     
      </div>
    </div>
  )
}