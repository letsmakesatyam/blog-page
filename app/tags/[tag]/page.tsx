import { getPostsMeta } from "@/lib/posts"
import ListItem from "@/app/components/ListItem"
import Link from "next/link"

export const revalidate = 86400

type Props = {
    params: {
        tag: string
    }
}

export async function generateStaticParams() {
    const posts = await getPostsMeta() //deduped!

    if (!posts) return []

    const tags = new Set(posts.map(post => post.tags).flat())

    return Array.from(tags).map((tag) => ({ tag }))
}

export function generateMetadata({ params: { tag } }: Props) {
    return {
        title: `Posts about ${tag}`
    }
}

export default async function TagPostList({ params: { tag } }: Props) {
    const posts = await getPostsMeta() //deduped!

    if (!posts) return (
        <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Sorry, no posts available.</p>
        </div>
    )

    const tagPosts = posts.filter(post => post.tags.includes(tag))

    if (!tagPosts.length) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
                <p className="text-6xl mb-6">🔍</p>
                <h1 className="text-2xl font-bold text-gray-100 mb-3">No posts found</h1>
                <p className="text-gray-400 mb-8">
                    No posts found for the keyword <span className="text-violet-400 font-semibold">#{tag}</span>
                </p>
                <Link href="/" className="btn-primary">
                    ← Back to Home
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12 animate-fade-in">
            {/* Back link */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition-colors duration-200 mb-10 group"
            >
                <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
                Back to home
            </Link>

            {/* Tag header */}
            <div className="mb-10">
                <p className="text-sm text-gray-500 uppercase tracking-widest font-semibold mb-2">
                    Tag Results
                </p>
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-50">
                        Posts tagged
                    </h1>
                    <span
                        className="text-2xl sm:text-3xl font-bold px-4 py-1 rounded-full"
                        style={{
                            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(6, 182, 212, 0.2))',
                            border: '1px solid rgba(124, 58, 237, 0.4)',
                            color: '#a78bfa',
                        }}
                    >
                        #{tag}
                    </span>
                </div>
                <p className="mt-3 text-gray-500">
                    {tagPosts.length} post{tagPosts.length !== 1 ? 's' : ''} found
                </p>
                <div className="mt-4 h-0.5 w-20 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
                />
            </div>

            {/* Posts list */}
            <ul className="w-full list-none p-0 space-y-4">
                {tagPosts.map((post, i) => (
                    <ListItem key={post.id} post={post} index={i} />
                ))}
            </ul>
        </div>
    )
}