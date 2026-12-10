import { useEffect, useReducer } from 'react';
import { useAuth } from '../../contexts/useAuth.js';
import TodoForm from '../TodoForm.jsx';
import TodoList from '../TodoList/TodoList.jsx';
import SortBy from '../../shared/SortBy.jsx';
import FilterInput from '../../shared/FilterInput.jsx';
import useDebounce from '../../utils/useDebounce.js';
import { todoReducer, initialTodoState, TODO_ACTIONS } from '../../reducers/todoReducer.js';

function TodosPage() {
  const { token } = useAuth();
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);

 useEffect(() => {
  async function fetchTodos() {
    dispatch({ type: TODO_ACTIONS.FETCH_START });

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

      const response = await fetch(`/api/tasks?${params}`, {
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

      dispatch({
        type: TODO_ACTIONS.FETCH_SUCCESS,
        payload: data.tasks,
      });
    } catch (error) {
      if (
        debouncedFilterTerm ||
        sortBy !== 'createdAt' ||
        sortDirection !== 'desc'
      ) {
        dispatch({
          type: TODO_ACTIONS.FETCH_FILTER_ERROR,
          payload: `Error filtering/sorting todos: ${error.message}`,
        });
      } else {
        dispatch({
          type: TODO_ACTIONS.FETCH_ERROR,
          payload: `Error fetching todos: ${error.message}`,
        });
      }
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

  dispatch({
    type: TODO_ACTIONS.ADD_TODO,
    payload: newTodo,
  });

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

    dispatch({
      type: TODO_ACTIONS.ADD_TODO_SUCCESS,
      payload: {
        tempId: newTodo.id,
        todo: data,
      },
    });
  } catch (error) {
    dispatch({
      type: TODO_ACTIONS.ADD_TODO_ERROR,
      payload: {
        tempId: newTodo.id,
        error: error.message,
      },
    });
  }
}

async function completeTodo(id) {
  const originalTodo = todoList.find((todo) => todo.id === id);
  const originalDataVersion = dataVersion;

  dispatch({
    type: TODO_ACTIONS.COMPLETE_TODO,
    payload: { id },
  });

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

    dispatch({
      type: TODO_ACTIONS.INVALIDATE_CACHE,
    });
  } catch (error) {
    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
      payload: {
        id,
        originalTodo,
        originalDataVersion,
        error: error.message,
      },
    });
  }
}

async function updateTodo(editedTodo) {
  const originalTodo = todoList.find(
    (todo) => todo.id === editedTodo.id
  );
  const originalDataVersion = dataVersion;

  dispatch({
    type: TODO_ACTIONS.UPDATE_TODO,
    payload: editedTodo,
  });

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

    dispatch({
      type: TODO_ACTIONS.INVALIDATE_CACHE,
    });
  } catch (error) {
    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_ERROR,
      payload: {
        id: editedTodo.id,
        originalTodo,
        originalDataVersion,
        error: error.message,
      },
    });
  }
}

  return (
    <div>
    {isTodoListLoading && <p>Loading todos...</p>}
      {error && (
       <div role="alert">
         <p>{error}</p>
   <button onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}>
  Clear Error
</button>
  </div>
)}
{filterError && (
  <div role="alert">
    <p>{filterError}</p>
    <button onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })}>
  Clear Filter Error
</button>

    <button
     onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
        >
      Reset Filters
    </button>
  </div>
)}

<SortBy
  sortBy={sortBy}
  sortDirection={sortDirection}
  onSortByChange={(value) =>
    dispatch({ type: TODO_ACTIONS.SET_SORT_BY, payload: value })
  }
  onSortDirectionChange={(value) =>
    dispatch({ type: TODO_ACTIONS.SET_SORT_DIRECTION, payload: value })
  }
/>

<FilterInput
  filterTerm={filterTerm}
  onFilterChange={(value) =>
    dispatch({ type: TODO_ACTIONS.SET_FILTER_TERM, payload: value })
  }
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