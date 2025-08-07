import { useNavigate } from 'react-router-dom'
import styles from './App.module.scss'
import PostList from './assets/components/PostList/PostList'
function App() {

  const navigate = useNavigate()
	return (
		<>
			<header className={styles.header}>
				<h1>Post List</h1>
				<button onClick={() => navigate("/auth")} className={styles.button}>
					Sign In
				</button>
			</header>
			<main>
				<PostList />
			</main>
		</>
	)
}

export default App
