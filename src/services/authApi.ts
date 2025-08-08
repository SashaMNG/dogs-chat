import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { User } from '../type'

export const authApi = createApi({
	reducerPath: 'authApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://jsonplaceholder.typicode.com',
	}),
	endpoints: builder => ({
		checkUser: builder.query<User[], string>({
			query: username => `/users?username=${username}`,
		}),
	}),
})

export const { useLazyCheckUserQuery } = authApi
