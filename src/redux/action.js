import { addTodo, removeTodo, setCompletedTodo, updateFilter } from './types'

export const todoAdd = (payload) => ({ type: addTodo, payload })
export const todoRemove = (payload) => ({ type: removeTodo, payload })
export const todoComplete = (payload) => ({ type: setCompletedTodo, payload })
export const filterChange = (payload) => ({ type: updateFilter, payload })
