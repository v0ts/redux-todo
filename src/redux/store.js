import { createStore } from 'redux'
import {
	addTodo,
	editTodo,
	removeTodo,
	setCompletedTodo,
	updateFilter,
	updateIsDoneFilter,
	updateIsAllFilter
} from './types'
import { v4 as uuid } from 'uuid'

const initialState = {
	todo: [{ id: 'someId', text: 'Some Text', completed: true }],
	filter: {
		text: '',
		isDone: false,
		isAll: true
	},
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

		case editTodo:
			const indexTodo = state.todo.findIndex(
				(item) => item.id === action.payload.id
			)
			return {
				...state,
				todo: [
					...state.todo.filter((item) => item.id !== action.payload.id),
					{
						...state.todo[indexTodo],
						text: action.payload.text,
					},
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
				filter: { ...state.filter, text: action.payload },
			}

		case updateIsDoneFilter:
			return {
				...state,
				filter: { ...state.filter, isDone: action.payload },
			}

		case updateIsAllFilter:
			return {
				...state,
				filter: { ...state.filter, isAll: action.payload },
			}

		default:
			return state
	}
}

export const store = createStore(reducer)
