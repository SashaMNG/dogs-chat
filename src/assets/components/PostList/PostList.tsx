import { useGetPostsQuery } from '../../../services/api'
import styles from './PostList.module.scss'

const PostList = () => {
	const { data: posts, isLoading, error } = useGetPostsQuery()

	if (isLoading) return <div>Loading...</div>
	if (error) return <div>Error loading data!</div>

	return (
		<ul className={styles.wrapper}>
      {posts?.map(post => (
        <li key={post.id} className={styles.postCard}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
	)
}

export default PostList
