function TaskItem({ task, onToggleTask }) {
  const isCompleted = task.status === 'Completed'

  return (
    <div className={`group flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg ${
      isCompleted
        ? 'bg-gradient-to-r from-green-50/50 to-emerald-50/50 border-green-200/50'
        : 'bg-gradient-to-r from-white to-gray-50/50 border-gray-200/50 hover:border-violet-300'
    }`}>
      <button
        onClick={() => onToggleTask(task.id)}
        className={`flex-shrink-0 w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-md ${
          isCompleted
            ? 'bg-gradient-to-br from-green-500 to-emerald-600 border-green-600 hover:from-green-600 hover:to-emerald-700 shadow-green-200'
            : 'border-gray-300 bg-white hover:border-violet-500 hover:bg-violet-50'
        }`}
        aria-label={isCompleted ? 'Mark as pending' : 'Mark as completed'}
      >
        {isCompleted && (
          <svg
            className="w-4 h-4 text-white transform scale-0 animate-[scaleIn_0.2s_ease-out_forwards]"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        )}
      </button>
      
      <div className="flex-1 min-w-0">
        <p
          className={`text-gray-800 font-medium transition-all duration-300 ${
            isCompleted
              ? 'line-through text-gray-400'
              : 'text-gray-700 group-hover:text-gray-900'
          }`}
        >
          {task.text}
        </p>
      </div>
      
      <span
        className={`px-4 py-1.5 rounded-full text-xs font-bold flex-shrink-0 shadow-sm transition-all duration-300 ${
          isCompleted
            ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-200'
            : 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700 border border-yellow-200'
        }`}
      >
        {task.status}
      </span>
    </div>
  )
}

export default TaskItem

