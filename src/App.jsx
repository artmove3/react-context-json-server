import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { AddTodoController, SearchInputContainer, TodoListContainer } from './components';
import { AppContext } from './context';

function App() {
	const [todos, setTodos] = useState([]);
	const [newTodo, setNewTodo] = useState('');
	const [currentUpdating, setCurrentUpdating] = useState('');
	const [isSorted, setIsSorted] = useState(false);
	const [findedTodos, setFindedTodos] = useState([]);
	const [searchValue, setSearchValue] = useState('');

	const store = {
		todos,
		newTodo,
		currentUpdating,
		isSorted,
		findedTodos,
		searchValue,
	};

	const dispatch = (action) => {
		const { type, payload } = action;
		switch (type) {
			case 'ADD_TODO': {
				setTodos((prevTodos) => [...prevTodos, payload]);
				break;
			}

			case 'REMOVE_TODO': {
				setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== payload));
				break;
			}

			case 'UPDATE_TODO': {
				setTodos((prevTodos) =>
					prevTodos.map((todo) => (todo.id === payload.id ? payload : todo)),
				);

				break;
			}

			case 'SET_TODOS': {
				setTodos(payload);
				break;
			}
			case 'SET_NEW_TODO': {
				setNewTodo(payload);
				break;
			}
			case 'SET_CURRENT_UPDATING': {
				setCurrentUpdating(payload);
				break;
			}
			case 'CHANGE_SORTED': {
				setIsSorted((sorted) => !sorted);
				break;
			}
			case 'SET_FINDED_TODOS': {
				setFindedTodos(payload);
				break;
			}
			case 'SET_SEARCH_VALUE': {
				setSearchValue(payload);
				break;
			}
			case 'RESET_SEARCH': {
				setFindedTodos([]), setSearchValue('');
				break;
			}
			case 'FIND_TODOS': {
				setFindedTodos(todos.filter((todo) => todo.title.includes(payload)));
				break;
			}

			default:
		}
	};

	useEffect(() => {
		fetch('http://localhost:3000/todos')
			.then((response) => response.json())
			.then((json) => {
				if (isSorted)
					setTodos(
						json.sort((a, b) =>
							a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
						),
					);
				else setTodos(json);
			});
	}, [isSorted]);

	return (
		<AppContext value={{ store, dispatch }}>
			<div className={styles.appContainer}>
				<SearchInputContainer />
				<TodoListContainer />
				<AddTodoController />
			</div>
		</AppContext>
	);
}

export default App;
