import 'katex/dist/katex.min.css'
import Markdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'
import Header from '../components/Header'
import { formatDate, posts } from '../lib/posts'

export default function PostPage({ slug }: { slug: string }) {
  const post = posts.find((item) => item.slug === slug)

  return (
    <>
      <Header />
      <main className="min-h-svh bg-white pb-20">
        <div className="grid-lines bg-hair py-12 md:py-16">
          <div className="wrap max-w-3xl">
            <a href="/blogs" className="btn">All posts</a>
            <h1 className="mt-8 text-4xl md:text-5xl">{post ? post.title : 'Post not found'}</h1>
            {post && (
              <p className="mt-4 font-bold">
                {formatDate(post.date)}
                {post.draft && ' (draft, only visible to you)'}
              </p>
            )}
          </div>
        </div>
        <article className="post wrap max-w-3xl pt-10">
          {post ? (
            <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
              {post.body}
            </Markdown>
          ) : (
            <p>This post doesn't exist, or its link has changed.</p>
          )}
        </article>
      </main>
    </>
  )
}
