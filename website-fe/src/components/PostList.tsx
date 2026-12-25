import { formatDate, type Post } from '../lib/posts'

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="space-y-5">
      {posts.map((post) => (
        <li key={post.slug} className="pixel bg-white p-7 sm:p-10">
          <p className="font-bold text-rose">
            {formatDate(post.date)}
            {post.draft && ' (draft, only visible to you)'}
          </p>
          <h3 className="mt-2 text-2xl sm:text-3xl">
            <a
              href={`/blogs/${post.slug}`}
              className="underline decoration-2 underline-offset-6 hover:decoration-4"
            >
              {post.title}
            </a>
          </h3>
          {post.summary && <p className="mt-3 max-w-prose">{post.summary}</p>}
        </li>
      ))}
    </ul>
  )
}
