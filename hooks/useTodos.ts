import { useReducer, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export type TodoItem = {
  id: string;
  title: string;
  done: boolean;
}

type State = {
  todos: TodoItem[];
}

type UseTodosType = State & {
  dispatch: Dispatch<Action>;
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
}

type Action =
  | { type: 'ADD_TODO'; title: string }
  | { type: 'DELETE_TODO'; id: string }
  | { type: 'TOGGLE_TODO'; id: string }

const initialState = {
  todos: []
}

const reducer = (state: State, action: Action ): State => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now().toString(), title: action.title, done: false }],
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.id),
      };
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.id
            ? { ...todo, done: !todo.done }
            : todo,
        ),
      };
    default:
      return state;
  }
}

export const useTodos = (): UseTodosType  => {
  const [title, setTitle] = useState<string>('');
  const [state, dispatch] = useReducer(reducer, initialState);

  return {
    todos: state.todos,
    dispatch,
    title,
    setTitle
  };
}