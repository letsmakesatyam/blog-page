import getFormattedDate from "@/lib/getFormattedDate"
import { getPostByName } from "@/lib/posts"
import { notFound } from "next/navigation"
import Link from "next/link"

export const revalidate = 0

type Props = {
  params: {
    postId: string
  }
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
      className="text-blue-500 hover:underline"
    >
      {tag}
    </Link>
  ))

  return (
    <main className="max-w-2xl mx-auto px-4">
      <h2 className="text-3xl font-bold mt-6 mb-2">{meta.title}</h2>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {pubDate}
      </p>

      <article className="prose dark:prose-invert max-w-none mt-6">
        {content}
      </article>

      <section className="mt-10">
        <h3 className="font-semibold mb-2">Related:</h3>
        <div className="flex flex-wrap gap-3">{tags}</div>
      </section>

      <p className="mt-10 mb-12">
        <Link
          href="/"
          className="text-blue-500 hover:underline"
        >
          ← Back to home
        </Link>
      </p>
    </main>
  )
}
