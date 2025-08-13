import { use } from 'react';
import { AppContext } from '../context';
import styles from '../App.module.css';

export const TodoListContainer = () => {
	const { store, dispatch } = use(AppContext);

	const { todos, findedTodos, currentUpdating } = store;

	const deleteTodoButtonHandler = (targetId) => {
		fetch(`http://localhost:3000/todos/${targetId}`, {
			method: 'DELETE',
		})
			.then(() => {
				// setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== targetId));
				dispatch({ type: 'REMOVE_TODO', payload: targetId });
			})
			.finally(() => dispatch({ type: 'RESET_SEARCH' }));
	};

	const updateButtonHandler = (e, targetId) => {
		if (e.code === 'Enter') {
			if (!e.target.value) {
				// setCurrentUpdating('');
				dispatch({ type: 'SET_CURRENT_UPDATING', payload: '' });
				return;
			}
			fetch(`http://localhost:3000/todos/${targetId}`, {
				method: 'PUT',
				headers: { 'Content-type': 'application/json;charset=utf-8' },
				body: JSON.stringify({
					id: targetId,
					title: e.target.value.trim(),
				}),
			})
				.then((response) => response.json())
				.then((updatedTodo) => {
					// setTodos((prevTodos) =>
					//     prevTodos.map((todo) =>
					//         todo.id === updatedTodo.id ? updatedTodo : todo,
					//     ),
					// );
					dispatch({ type: 'UPDATE_TODO', payload: updatedTodo });
				})
				.finally(() => {
					// setCurrentUpdating('');
					dispatch({ type: 'SET_CURRENT_UPDATING', payload: '' });
					// resetSearch();
					dispatch({ type: 'RESET_SEARCH' });
				});
		}
	};

	return (
		<>
			{Object.entries(findedTodos.length === 0 ? todos : findedTodos).map(
				([key, { id, title }]) => {
					return (
						<div className={styles.todoItem} key={key}>
							<p id={id}>{title}</p>
							<div className={styles.todoItemOptionsContainer}>
								<button
									id={id}
									onClick={() => deleteTodoButtonHandler(id)}
								>
									Удалить дело
								</button>
								{currentUpdating === id ? (
									<input
										onKeyUp={(event) =>
											updateButtonHandler(event, id)
										}
										placeholder="Нажми Enter, чтобы обновить"
									></input>
								) : (
									<button
										onClick={() =>
											dispatch({
												type: 'SET_CURRENT_UPDATING',
												payload: id,
											})
										}
									>
										Обновить дело
									</button>
								)}
							</div>
						</div>
					);
				},
			)}
		</>
	);
};
