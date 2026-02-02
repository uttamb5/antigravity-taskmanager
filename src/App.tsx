import { Dashboard } from './components/Dashboard'
import { Login } from './components/Login'
import { useTaskStore } from './store/useTaskStore'

function App() {
  const { isAuthenticated } = useTaskStore()

  return (
    <>
      {isAuthenticated ? <Dashboard /> : <Login />}
    </>
  )
}

export default App
