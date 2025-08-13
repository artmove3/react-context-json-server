import { use } from 'react';
import { AppContext } from '../context';
import styles from '../App.module.css';

export const AddTodoController = () => {
	const { store, dispatch } = use(AppContext);
	const { newTodo, isSorted } = store;

	const resetSearch = () => {
		// setFindedTodos([]);
		dispatch({ type: 'RESET_SEARCH' });
		// setSearchValue('');
	};

	const addTodoButtonHandle = () => {
		if (!newTodo) {
			// setNewTodo('');
			dispatch({ type: 'SET_NEW_TODO', payload: '' });
			return;
		}
		fetch('http://localhost:3000/todos', {
			method: 'POST',
			headers: { 'Content-type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				id: Date.now(),
				title: newTodo.trim(),
			}),
		})
			.then((rawResponse) => rawResponse.json())
			.then((response) => {
				// setTodos((prevTodos) => [...prevTodos, response]);
				dispatch({ type: 'ADD_TODO', payload: response });
				// setNewTodo('');
				dispatch({ type: 'SET_NEW_TODO', payload: '' });
			})
			.finally(() => resetSearch());
	};

	const sortTodosButtonHandler = () => {
		// setIsSorted((prev) => !prev);
		dispatch({ type: 'CHANGE_SORTED' });
		resetSearch();
	};
	return (
		<>
			<input
				type="text"
				value={newTodo}
				className={styles.addTodoInput}
				onChange={({ target }) => {
					// setNewTodo(target.value);
					dispatch({ type: 'SET_NEW_TODO', payload: target.value });
				}}
			/>
			<button onClick={addTodoButtonHandle}>Добавить дело</button>
			<button onClick={sortTodosButtonHandler}>
				{isSorted ? 'Отменить сортировку' : 'По алфавиту'}
			</button>
		</>
	);
};
