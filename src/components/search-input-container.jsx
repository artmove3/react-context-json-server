import { use } from 'react';
import { AppContext } from '../context';
import styles from '../App.module.css';

export const SearchInputContainer = () => {
	const { store, dispatch } = use(AppContext);

	const { todos, searchValue } = store;

	const searchInputHandler = (value) => {
		// setSearchValue(value);
		dispatch({ type: 'SET_SEARCH_VALUE', payload: value });
		if (value && value.length > 2) {
			// setFindedTodos(todos.filter((todo) => todo.title.includes(value)));
			dispatch({ type: 'FIND_TODOS', payload: value });
		} else dispatch({ type: 'SET_FINDED_TODOS', payload: [] });
	};

	return (
		<>
			{todos.length > 0 && (
				<div className={styles.searchContainer}>
					<h3>Поиск в списке дел:</h3>
					<input
						className={styles.searchInput}
						type="text"
						value={searchValue}
						placeholder="Поиск начинается с трех символов"
						onChange={({ target }) => searchInputHandler(target.value)}
					/>
				</div>
			)}
		</>
	);
};
