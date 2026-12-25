import { posts } from '../lib/posts'
import PostList from './PostList'

const RECENT = 5

export default function Blog() {
  if (posts.length === 0) return null

  return (
    <section id="blog" className="grid-lines bg-hair py-16 md:py-24">
      <div className="wrap">
        <h2 className="mb-10 text-4xl md:text-5xl">Blog</h2>
        <PostList posts={posts.slice(0, RECENT)} />
        <a href="/blogs" className="btn btn-star mt-10">See all posts</a>
      </div>
    </section>
  )
}
