
import { useMemo } from 'react'
import TodoListItem from './TodoListItem.jsx'

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo, 
  dataVersion,
  statusFilter = 'all',
}) {
  const filteredTodoList = useMemo(() => {
    let filteredTodos = todoList

    if (statusFilter === 'active') {
      filteredTodos = todoList.filter(
        (todo) => !todo.isCompleted
      )
    } else if (statusFilter === 'completed') {
      filteredTodos = todoList.filter(
        (todo) => todo.isCompleted
      )
    }

    return {
      version: dataVersion,
      todos: filteredTodos,
    }
  }, [todoList, dataVersion, statusFilter])

  if (filteredTodoList.todos.length === 0) {
    if (statusFilter === 'active') {
      return <p className="todo-empty">No active todos found.</p>
    }

    if (statusFilter === 'completed') {
      return <p className="todo-empty">No completed todos found.</p>
    }

    return <p className="todo-empty">Add todo above to get started.</p>
  }

  return (
    <ul className="todo-list">
      {filteredTodoList.todos.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onCompleteTodo={onCompleteTodo}
          onUpdateTodo={onUpdateTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  )
}

export default TodoList
