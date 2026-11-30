import { useEffect, useState, useCallback } from 'react';
import TodoForm from '../TodoForm.jsx';
import TodoList from '../TodoList/TodoList.jsx';
import SortBy from '../../shared/SortBy.jsx';
import FilterInput from '../../shared/FilterInput.jsx';
import useDebounce from '../../utils/useDebounce.js';

function TodosPage({ token }) {
  const [todoList, setTodoList] = useState([]);
  const [error, setError] = useState('');
  const [filterError, setFilterError] = useState('');
  const [isTodoListLoading, setIsTodoListLoading] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterTerm, setFilterTerm] = useState('');
  const debouncedFilterTerm = useDebounce(filterTerm, 300);
  const [dataVersion, setDataVersion] = useState(0);
  
  const invalidateCache  = useCallback(() => {
    setDataVersion((prev) => prev + 1);
  }, []);

  useEffect(() => {
  async function fetchTodos() {
    setIsTodoListLoading(true);
    setError('');

    try {
      const paramsObject = {
  page: '0',
  limit: '100',
  sortBy,
  sortDirection,
};

if (debouncedFilterTerm) {
  paramsObject.find = debouncedFilterTerm;
}

const params = new URLSearchParams(paramsObject);

      const response = await fetch(`/api/tasks?${params}`, 
        {
        headers: {
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
      });

      const data = await response.json();

      if (response.status === 401) {
        throw new Error('Unauthorized. Please log in again.');
      }

      if (!response.ok) {
        throw new Error('Failed to fetch todos.');
      }

      setTodoList(data.tasks);
      setFilterError('');
   } catch (error) {
  if (debouncedFilterTerm || sortBy !== 'createdAt' || sortDirection !== 'desc') {
    setFilterError(`Error filtering/sorting todos: ${error.message}`);
  } else {
    setError(`Error fetching todos: ${error.message}`);
  }
} finally {
      setIsTodoListLoading(false);
    }
  }

  if (token) {
    fetchTodos();
  }
}, [token, sortBy, sortDirection, debouncedFilterTerm]);


async function addTodo(todoTitle) {
  const newTodo = {
    id: Date.now(),
    title: todoTitle,
    isCompleted: false,
  };

  setTodoList((prevTodos) => [...prevTodos, newTodo]);
   try {
    const response = await fetch('/api/tasks', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-CSRF-TOKEN': token,
  },
  credentials: 'include',
  body: JSON.stringify({
    title: todoTitle,
    isCompleted: false,
  }),
});
 const data = await response.json();
 if (!response.ok) {
  throw new Error('Failed to add todo.');
 }
  invalidateCache();

setTodoList((prevTodos) =>
  prevTodos.map((todo) =>
    todo.id === newTodo.id ? data : todo
  )
);

  } catch (error) {
setTodoList((prevTodos) =>
  prevTodos.filter((todo) => todo.id !== newTodo.id)

);
setError(error.message);
  }

}

async function completeTodo(id) {
  const originalTodos = [...todoList];
  const updatedTodos = todoList.map((todo) => {
    if (todo.id === id) {
      return { ...todo, isCompleted: true };
    }
    return todo;
  });

  setTodoList(updatedTodos);
  
  try {
const response = await fetch(`/api/tasks/${id}`, {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'X-CSRF-TOKEN': token,
  },
  credentials: 'include',
  body: JSON.stringify({
    isCompleted: true,
  }),
}); 

if (!response.ok) {
  throw new Error('Failed to complete todo.');
  }
  invalidateCache();

} catch (error) {
setTodoList(originalTodos);
setError(error.message);
}
}


async function updateTodo(editedTodo) {
  const originalTodos = [...todoList];
  const updatedTodos = todoList.map((todo) => {
    if (todo.id === editedTodo.id) {
      return editedTodo;
    }
    return todo;
  });

  setTodoList(updatedTodos);
  try {
    const response = await fetch(`/api/tasks/${editedTodo.id}`, {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'X-CSRF-TOKEN': token,
  },
  credentials: 'include',
  body: JSON.stringify({
    title: editedTodo.title,
    isCompleted: editedTodo.isCompleted,
  }),
});
if (!response.ok) {
  throw new Error('Failed to update todo.');
}
invalidateCache();
} catch (error) {
setTodoList(originalTodos);
setError(error.message);
}
}
  return (
    <div>
    {isTodoListLoading && <p>Loading todos...</p>}
      {error && (
       <div role="alert">
         <p>{error}</p>
    <button onClick={() => setError('')}>
  Clear Error
    </button>
  </div>
)}
{filterError && (
  <div role="alert">
    <p>{filterError}</p>
     <button onClick={() => setFilterError('')}>
      Clear Filter Error
    </button>

    <button
      onClick={() => {
        setFilterTerm('');
        setSortBy('createdAt');
        setSortDirection('desc');
        setFilterError('');
      }}
        >
      Reset Filters
    </button>
  </div>
)}

<SortBy 
    sortBy={sortBy}
    sortDirection={sortDirection}
    onSortByChange={setSortBy}
    onSortDirectionChange={setSortDirection}
/>

<FilterInput
  filterTerm={filterTerm}
  onFilterChange={setFilterTerm}
/>

    <TodoForm onAddTodo={addTodo} />

<TodoList
  todoList={todoList}
  onCompleteTodo={completeTodo}
  onUpdateTodo={updateTodo}
  dataVersion={dataVersion}
/>
      {/* We'll add the todo functions and components here next. */}
    </div>
  );
}
export default TodosPage;