
import getFormattedDate from "@/lib/getFormattedDate"
import { getPostByName, getPostsMeta } from "@/lib/posts"
import { notFound } from "next/navigation"
import Link from "next/link"

export const revalidate = 86400

type Props = {
  params: {
    postId: string
  }
}

export async function generateStaticParams() {
  const posts = await getPostsMeta()

  if (!posts) return []

  return posts.map((post) => ({
    postId: post.id
  }))
}

export async function generateMetadata({ params: { postId } }: Props) {
  const post = await getPostByName(`${postId}.mdx`)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: post.meta.title,
  }
}

export default async function Post({ params: { postId } }: Props) {
  const post = await getPostByName(`${postId}.mdx`)

  if (!post) notFound()

  const { meta, content } = post

  const pubDate = getFormattedDate(meta.date)

  const tags = meta.tags?.map((tag, i) => (
    <Link
      key={i}
      href={`/tags/${tag}`}
      className="tag-pill"
    >
      #{tag}
    </Link>
  ))

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition-colors duration-200 mb-10 group"
      >
        <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
        Back to home
      </Link>

      {/* Article card */}
      <article className="glass-card p-8 sm:p-10">
        {/* Header */}
        <header className="mb-8 pb-8 border-b border-white/10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-50 leading-tight mb-3">
            {meta.title}
          </h1>
          <time className="inline-flex items-center gap-2 text-sm text-gray-500 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
            {pubDate}
          </time>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {content}
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <footer className="mt-10 pt-8 border-t border-white/10">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">
              Related Topics
            </p>
            <div className="flex flex-wrap gap-2">
              {tags}
            </div>
          </footer>
        )}
      </article>
    </div>
  )
}
