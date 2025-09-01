import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./actions"


function App() {
  const dispatch = useDispatch()
  const { loading, data, error } = useSelector((state => state))

  useEffect(() => {
    dispatch(fetchPosts())
  }, [dispatch])

  if (loading) return <h1>Loading </h1>
  if (error) return <h1 style={{ color: "red" }}>Error: {error}</h1>

  return (
    <div>

      <h1>POSTS</h1>

      <ul>
        {data.slice(0, 5).map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  )
}
export default App
