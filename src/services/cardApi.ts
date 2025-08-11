import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Post } from '../type'

export const cardApi = createApi({
	reducerPath: 'cardApi',
	baseQuery: fetchBaseQuery({
		baseUrl: 'https://jsonplaceholder.typicode.com',
	}),
	endpoints: build => ({
		getPosts: build.query<Post[], void>({
			query: () => '/posts',
		}),
	}),
})

export const { useGetPostsQuery } = cardApi
