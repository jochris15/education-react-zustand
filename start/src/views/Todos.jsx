import { useState, useEffect } from 'react';
import axios from 'axios'


export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchTodos() {
    try {
      setLoading(true)
      const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos')

      setTodos(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const btnBase =
    'btn-nb flex-1 py-4 text-base font-black tracking-wider';

  if (loading) {
    return (
      <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
        <div className="panel-nb nb-shadow-lg p-6 md:p-10 text-center max-w-sm w-full">
          <div className="bg-indigo-500 text-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block py-2 px-4 mb-4 font-black">
            Loading todos…
          </div>
          <p className="text-base font-black text-black">Fetching tasks from JSONPlaceholder</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
        <div className="panel-nb nb-shadow-lg p-6 md:p-10 text-center max-w-sm w-full">
          <div className="bg-rose-500 text-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block py-2 px-4 mb-4 font-black">
            Error
          </div>
          <p className="text-base font-black text-black mb-2">{error}</p>
          <button onClick={fetchTodos} className={`bg-amber-500 text-black active:bg-amber-400`}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="panel-nb nb-shadow-xl overflow-hidden">
          <div className="bg-indigo-600 border-b-4 border-black p-4 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="w-full md:w-auto">
                <h1 className="font-display text-2xl md:text-3xl font-black text-white leading-none mb-1 unwrap">
                  Todos List
                </h1>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse nb-border">
              <thead>
                <tr className="bg-black border-b-4 border-black">
                  <th className="p-4 md:p-5 font-black text-white text-xs uppercase tracking-wider border-r-4 border-black">
                    ID
                  </th>
                  <th className="p-4 md:p-5 font-black text-white text-xs uppercase tracking-wider border-r-4 border-black">
                    User ID
                  </th>
                  <th className="p-4 md:p-5 font-black text-white text-xs uppercase tracking-wider border-r-4 border-black">
                    Title
                  </th>
                  <th className="p-4 md:p-5 font-black text-white text-xs uppercase tracking-wider border-l-4 border-black">
                    Completed
                  </th>
                </tr>
              </thead>
              <tbody>
                {todos.map((todo) => (
                  <tr
                    key={todo.id}
                    className="border-b-4 border-black bg-white hover:bg-yellow-100 transition-colors duration-100 group text-center"
                  >
                    <td className="p-4 md:p-5 font-black text-black border-r-4 border-black">
                      {todo.id}
                    </td>
                    <td className="p-4 md:p-5 text-black border-r-4 border-black">
                      {todo.userId}
                    </td>
                    <td className="p-4 md:p-5 text-black border-r-4 border-black font-semibold">
                      {todo.title}
                    </td>
                    <td className="p-4 md:p-5 text-black border-r-4 border-black">
                      <span
                        className={`px-3.5 py-2 border-4 border-black font-black text-white text-xs uppercase ${todo.completed
                          ? 'bg-green-600 active:bg-green-500'
                          : 'bg-rose-600 active:bg-rose-500'
                          }`}
                      >
                        {todo.completed ? 'Done' : 'Open'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}