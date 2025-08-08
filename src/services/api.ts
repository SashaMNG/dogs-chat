import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Post } from '../type'

export const api = createApi({
	reducerPath: 'api',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://jsonplaceholder.typicode.com',
	}),
	endpoints: builder => ({
		getPosts: builder.query<Post[], void>({
			query: () => '/posts',
		}),
	}),
})

export const { useGetPostsQuery } = api
