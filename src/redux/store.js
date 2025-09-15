import { createStore } from 'redux'
import { addTodo, removeTodo, setCompletedTodo, updateFilter } from './types'
import { v4 as uuid } from 'uuid'

const initialState = {
	todo: [{ id: 'someId', text: 'Some Text', completed: true }],
	filter: '',
}

const reducer = (state = initialState, action) => {
	switch (action.type) {
		case addTodo:
			return {
				...state,
				todo: [
					...state.todo,
					{ id: uuid(), text: action.payload, completed: false },
				],
			}

		case removeTodo:
			return {
				...state,
				todo: [...state.todo.filter((item) => item.id !== action.payload)],
			}

		case setCompletedTodo:
			return {
				...state,
				todo: state.todo.map((item) =>
					item.id === action.payload
						? { ...item, completed: !item.completed }
						: item
				),
			}

		case updateFilter:
			return {
				...state,
				filter: action.payload,
			}

		default:
			return state
	}
}

export const store = createStore(reducer)
