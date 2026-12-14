export const initialTodoState = {
    todoList: [],
    error: '',
    filterError: '',
    isTodoListLoading: false,
    sortBy: 'createdAt',
    sortDirection: 'desc',
    filterTerm: '',
    dataVersion: 0,
};

export const TODO_ACTIONS = {
    FETCH_START: 'FETCH_START',
    FETCH_SUCCESS: 'FETCH_SUCCESS',
    FETCH_ERROR: 'FETCH_ERROR',
    FETCH_FILTER_ERROR: 'FETCH_FILTER_ERROR',
    ADD_TODO: 'ADD_TODO',
    ADD_TODO_SUCCESS: 'ADD_TODO_SUCCESS',
    ADD_TODO_ERROR: 'ADD_TODO_ERROR',
    COMPLETE_TODO: 'COMPLETE_TODO',
    COMPLETE_TODO_ERROR: 'COMPLETE_TODO_ERROR',
    UPDATE_TODO: 'UPDATE_TODO',
    UPDATE_TODO_ERROR: 'UPDATE_TODO_ERROR',
    DELETE_TODO: 'DELETE_TODO',
    SET_SORT_BY: 'SET_SORT_BY',
    SET_SORT_DIRECTION: 'SET_SORT_DIRECTION',
    SET_FILTER_TERM: 'SET_FILTER_TERM',
    CLEAR_ERROR: 'CLEAR_ERROR',
    CLEAR_FILTER_ERROR: 'CLEAR_FILTER_ERROR',
    RESET_FILTERS: 'RESET_FILTERS',
    INVALIDATE_CACHE: 'INVALIDATE_CACHE',
};

export function todoReducer(state, action) {
    switch (action.type) {
        case TODO_ACTIONS.FETCH_START:
            return {
                ...state,
                isTodoListLoading: true,
                error: '',
            };


        case TODO_ACTIONS.FETCH_SUCCESS:
            return {    
                ...state,
                todoList: action.payload,
                isTodoListLoading: false,
                error: '',
                filterError: '',
           };

         case TODO_ACTIONS.FETCH_ERROR:
            return {
                ...state,
                isTodoListLoading: false,
                error: action.payload,
            };  

        case TODO_ACTIONS.ADD_TODO:
            return {
                    ...state,
                   todoList: [...state.todoList, action.payload],
                    error: '',
                };

        case TODO_ACTIONS.ADD_TODO_SUCCESS:
            return {
                ...state,
                todoList: state.todoList.map((todo) =>
                    todo.id === action.payload.tempId ? action.payload.todo : todo
                ),  
               dataVersion: state.dataVersion + 1,
            };
      case TODO_ACTIONS.ADD_TODO_ERROR:
            return {
                ...state,
                todoList: state.todoList.filter((todo) => todo.id !== action.payload.tempId),
                error: action.payload.error,
            };

        case TODO_ACTIONS.COMPLETE_TODO:
              return {
        ...state,
        todoList: state.todoList.map((todo) =>
            todo.id === action.payload.id
                ? { ...todo, isCompleted: !todo.isCompleted }
                : todo
               ),
               dataVersion: state.dataVersion + 1,
           };

        case TODO_ACTIONS.UPDATE_TODO:
            return {
                ...state,
                todoList: state.todoList.map((todo) =>
                    todo.id === action.payload.id ? action.payload : todo
                ),
                dataVersion: state.dataVersion + 1,
            };


       case TODO_ACTIONS.SET_SORT_BY:
           return {
              ...state,
              sortBy: action.payload,
           };

      case TODO_ACTIONS.SET_SORT_DIRECTION:
           return {
              ...state,
              sortDirection: action.payload,
          };

      case TODO_ACTIONS.SET_FILTER_TERM:
           return {
             ...state,
             filterTerm: action.payload,
         };

     case TODO_ACTIONS.RESET_FILTERS:
          return {
           ...state,
           sortBy: 'createdAt',
           sortDirection: 'desc',
           filterTerm: '',
           filterError: '',
        };
    case TODO_ACTIONS.CLEAR_ERROR:
          return {
         ...state,
         error: '',
        };

    case TODO_ACTIONS.CLEAR_FILTER_ERROR:
         return {
        ...state,
        filterError: '',
        };

    case TODO_ACTIONS.INVALIDATE_CACHE:
         return {
         ...state,
         dataVersion: state.dataVersion + 1,
     };   



    case TODO_ACTIONS.COMPLETE_TODO_ERROR:
        return {
        ...state,
        todoList: state.todoList.map((todo) =>
        todo.id === action.payload.id ? action.payload.originalTodo : todo
      ),
      error: action.payload.error,
       };

   case TODO_ACTIONS.UPDATE_TODO_ERROR:
      return {
      ...state,
      todoList: state.todoList.map((todo) =>
      todo.id === action.payload.id ? action.payload.originalTodo : todo
     ),
      dataVersion: action.payload.originalDataVersion,
     error: action.payload.error,
      };


    case TODO_ACTIONS.DELETE_TODO:
    return {
        ...state,
        todoList: state.todoList.filter(
            (todo) => todo.id !== action.payload
        ),
        dataVersion: state.dataVersion + 1,
    };

    default:
    throw new Error(`Unknown action type: ${action.type}`);
    }
}


