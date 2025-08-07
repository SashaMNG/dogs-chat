import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../app/authSlice'
import { useAppDispatch } from '../../app/hook'
import styles from './AuthPage.module.scss'

const AuthPage = () => {
	const [userName, setUserName] = useState('')
	const navigate = useNavigate()
	const dispatch = useAppDispatch()

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		dispatch(login(userName))
		navigate('/')
	}

	return (
		<div className={styles.wrapper}>
			<h2 className={styles.title}>Sign In</h2>
			<form onSubmit={handleSubmit} className={styles.form}>
				<div className={styles.formGroup}>
					<label htmlFor='username'>Username:</label>
					<input
						type='text'
						id='username'
						value={userName}
						placeholder='Enter username'
						onChange={e => setUserName(e.target.value)}
						required
					/>
				</div>
				<button type='submit' className={styles.button}>
					Send
				</button>
			</form>
		</div>
	)
}

export default AuthPage
