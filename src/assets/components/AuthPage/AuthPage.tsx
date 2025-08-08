import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useLazyCheckUserQuery } from '../../../services/authApi'
import { loginSuccess } from '../../app/authSlice'
import { useAppDispatch } from '../../app/hook'
import styles from './AuthPage.module.scss'

const AuthPage = () => {
	const [userName, setUserName] = useState('')
	const [error, setError] = useState('')
	const navigate = useNavigate()
	const dispatch = useAppDispatch()
	const [checkUser] = useLazyCheckUserQuery()

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError('')

		try {
			const { data: users, error: apiError } = await checkUser(userName)

			if (apiError) {
				setError('API request failed')
				return
			}

			if (users && users.length > 0) {
				dispatch(loginSuccess(users[0]))
				alert('Вы успешно авторизованы!')
				navigate('/')
			} else {
				alert('Пользователь не найден')
			}
		} catch (err) {
			alert('Ошибка сети. Пожалуйста, попробуйте позже.')
			console.error('Auth error:', err)
		}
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
					{error && <span className={styles.error}>{error}</span>}
				</div>
				<button type='submit' className={styles.button}>
					Send
				</button>
			</form>
		</div>
	)
}

export default AuthPage
