function TaskItem({ task, onToggleTask }) {
  const isCompleted = task.status === 'Completed'

  return (
    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <button
        onClick={() => onToggleTask(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          isCompleted
            ? 'bg-green-500 border-green-500 hover:bg-green-600'
            : 'border-gray-300 hover:border-blue-500'
        }`}
        aria-label={isCompleted ? 'Mark as pending' : 'Mark as completed'}
      >
        {isCompleted && (
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        )}
      </button>
      
      <div className="flex-1 min-w-0">
        <p
          className={`text-gray-800 ${
            isCompleted
              ? 'line-through text-gray-500'
              : ''
          }`}
        >
          {task.text}
        </p>
      </div>
      
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
          isCompleted
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}
      >
        {task.status}
      </span>
    </div>
  )
}

export default TaskItem

