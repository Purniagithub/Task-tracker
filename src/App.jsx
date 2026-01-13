import { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'

function App() {
  const [tasks, setTasks] = useState([])

  // Load tasks from localStorage on mount
  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks')
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks))
      } catch (error) {
        console.error('Error parsing tasks from localStorage:', error)
        setTasks([])
      }
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add a new task
  const addTask = (taskText) => {
    if (taskText.trim() === '') return
    
    const newTask = {
      id: crypto.randomUUID(),
      text: taskText.trim(),
      status: 'Pending'
    }
    
    setTasks([...tasks, newTask])
  }

  // Toggle task completion status
  const toggleTask = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: task.status === 'Pending' ? 'Completed' : 'Pending' }
        : task
    ))
  }

  const completedCount = tasks.filter(task => task.status === 'Completed').length
  const pendingCount = tasks.filter(task => task.status === 'Pending').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-3xl shadow-2xl mb-6 transform hover:scale-110 hover:rotate-6 transition-all duration-500">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-6xl font-black bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-3 tracking-tight">
            Task Tracker
          </h1>
          <p className="text-gray-600 text-xl font-medium">Stay organized and get things done</p>
          
          {tasks.length > 0 && (
            <div className="flex justify-center gap-6 mt-6">
              <div className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-700 font-semibold">{pendingCount} Pending</span>
                </div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-700 font-semibold">{completedCount} Completed</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 md:p-10 transform transition-all duration-300 hover:shadow-3xl">
          <TaskInput onAddTask={addTask} />
          <TaskList tasks={tasks} onToggleTask={toggleTask} />
        </div>
      </div>
    </div>
  )
}

export default App

