import { useState } from 'react'
import Header from '../components/Header'
import PostList from '../components/PostList'
import { posts } from '../lib/posts'

export default function BlogsPage() {
  const [query, setQuery] = useState('')

  // Every word has to appear in the title, in any order.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matches = posts.filter((post) => {
    const title = post.title.toLowerCase()
    return words.every((word) => title.includes(word))
  })

  return (
    <>
      <Header />
      <main className="grid-lines min-h-svh bg-hair py-12 md:py-16">
        <div className="wrap">
          <h1 className="text-4xl md:text-5xl">All blog posts</h1>
          {posts.length === 0 ? (
            <p className="mt-10">No posts yet. Check back soon.</p>
          ) : (
            <>
              <label htmlFor="post-search" className="mt-8 block font-bold">
                Search by title
              </label>
              <input
                id="post-search"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="mt-2 block h-13 w-full max-w-md border-4 border-ink bg-white px-4 text-lg focus-visible:outline-offset-2"
              />
              <p role="status" className="mt-3 mb-8 min-h-7">
                {words.length > 0 &&
                  (matches.length === 0
                    ? `No titles match “${query.trim()}”.`
                    : `${matches.length} of ${posts.length} posts`)}
              </p>
              <PostList posts={matches} />
            </>
          )}
        </div>
      </main>
    </>
  )
}
