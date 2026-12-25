import { lazy, Suspense, useEffect } from 'react'
import { posts } from './lib/posts'
import BlogsPage from './page/BlogsPage'
import Home from './page/Home'

// Loaded on demand, so visitors only download the math renderer to read a post.
const PostPage = lazy(() => import('./page/PostPage'))

// Links between pages are ordinary page loads, so the address never changes under us.
// '/' is the home page, '/blogs' lists every post and '/blogs/<slug>' is one post.
const [section, slug] = window.location.pathname.split('/').filter(Boolean)
const siteTitle = document.title

function pageTitle() {
  if (section !== 'blogs') return siteTitle
  const post = posts.find((item) => item.slug === slug)
  return `${post ? post.title : 'Blog'} | ${siteTitle}`
}

export default function App() {
  useEffect(() => {
    document.title = pageTitle()
    // The browser looks for '/#about' before React has drawn it, so scroll there now.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  if (section !== 'blogs') return <Home />
  if (!slug) return <BlogsPage />
  return (
    <Suspense fallback={<p className="wrap py-20 font-bold">Loading post…</p>}>
      <PostPage slug={slug} />
    </Suspense>
  )
}
