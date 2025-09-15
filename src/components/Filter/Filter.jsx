import { useDispatch } from 'react-redux'
import style from './Filter.module.css'
import { filterChange } from '../../redux/action'

export const Filter = () => {
	const dispatch = useDispatch()

	const handleFilter = () => {
		const input = document.getElementById('filter')

		dispatch(filterChange(input.value.trim()))

		input.value = ''
	}

	return (
		<section className={style.section}>
			<input
				type='text'
				name='filter'
				id='filter'
				className={style.input}
				placeholder='Filter Todo'
			/>
			<button onClick={handleFilter} type='button' className={style.button}>
				Search
			</button>
		</section>
	)
}
