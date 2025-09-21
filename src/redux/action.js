import {
	updateIsDoneFilter,
	addTodo,
	removeTodo,
	setCompletedTodo,
	updateFilter,
	editTodo,
	updateIsAllFilter
} from './types'

export const todoAdd = (payload) => ({ type: addTodo, payload })
export const todoEdit = (payload) => ({ type: editTodo, payload })
export const todoRemove = (payload) => ({ type: removeTodo, payload })
export const todoComplete = (payload) => ({ type: setCompletedTodo, payload })
export const filterChange = (payload) => ({ type: updateFilter, payload })
export const isDoneFilterChange = (payload) => ({
	type: updateIsDoneFilter,
	payload,
})
export const isAllFilterChange = (payload) => ({
	type: updateIsAllFilter,
	payload,
})
