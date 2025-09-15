import './App.css'
import { CreateTodo } from './components/CreateTodo/CreateTodo'
import { Filter } from './components/Filter/Filter'
import { TodoList } from './components/TodoList/TodoList'

function App() {
	return (
		<div className='App'>
			<CreateTodo />
			<Filter />
			<TodoList />
		</div>
	)
}

export default App
