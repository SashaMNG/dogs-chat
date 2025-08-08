import { useNavigate } from 'react-router-dom'
import styles from './App.module.scss'
import { logout } from './assets/app/authSlice'
import { useAppDispatch, useAppSelector } from './assets/app/hook'
import PostList from './assets/components/PostList/PostList'
function App() {
	const navigate = useNavigate()
	const dispatch = useAppDispatch()
	const { isAuthenticated, user } = useAppSelector(state => state.auth)

	const handleLogout = () => {
		dispatch(logout())
		navigate('/')
	}

	return (
		<>
			<header className={styles.header}>
				<h1>Post List</h1>
				{isAuthenticated ? (
					<div className={styles.authContainer}>
						<span className={styles.text}>
							Добро пожаловать, {user?.username}
						</span>
						<button onClick={handleLogout} className={styles.button}>
							Log Out
						</button>
					</div>
				) : (
					<button onClick={() => navigate('/auth')} className={styles.button}>
						Sign In
					</button>
				)}
			</header>
			<main>
				<PostList />
			</main>
		</>
	)
}

export default App
