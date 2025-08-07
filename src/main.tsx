import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.tsx'
import { store } from './assets/app/store'
import AuthPage from './assets/components/AuthPage/AuthPage.tsx'

createRoot(document.getElementById('root')!).render(
	<Provider store={store}>
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<App />} />
				<Route path='/auth' element={<AuthPage />} />
				<Route path='*' element={<div>Not Found</div>} />
			</Routes>
		</BrowserRouter>
	</Provider>
)
