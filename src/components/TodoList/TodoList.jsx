import { useDispatch, useSelector } from 'react-redux'
import style from './TodoList.module.css'
import { todoComplete, todoRemove } from '../../redux/action'

export const TodoList = () => {
	const state = useSelector((state) => state)
	const todos = state.todo
	const filter = state.filter
	const dispatch = useDispatch()

	const filteredTodos =
		filter !== ''
			? todos.filter((item) =>
					item.text.toLowerCase().includes(filter.toLowerCase())
			  )
			: todos

	console.log(todos)
	console.log(filter)
	console.log(filteredTodos)

	const handleDelClick = (id) => {
		dispatch(todoRemove(id))
	}

	const handleTick = (id) => {
		dispatch(todoComplete(id))
	}

	return (
		<section>
			<ul className={style.list}>
				{filteredTodos.map((item) => (
					<li className={style.item} key={item.id}>
						{item.completed ? (
							<input
								type='checkbox'
								name='completed'
								id='completed'
								className={style.checkbox}
								defaultChecked
								onChange={() => handleTick(item.id)}
							/>
						) : (
							<input
								type='checkbox'
								name='completed'
								id='completed'
								className={style.checkbox}
								onChange={() => handleTick(item.id)}
							/>
						)}

						<p className={style.text}>{item.text}</p>
						<button
							onClick={() => handleDelClick(item.id)}
							type='button'
							className={style.close}
						>
							Del
						</button>
					</li>
				))}
			</ul>
		</section>
	)
}
