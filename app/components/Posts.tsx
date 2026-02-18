import { getPostsMeta } from "@/lib/posts"
import ListItem from "./ListItem"

export default async function Posts() {
    const posts = await getPostsMeta()

    if (!posts) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-400 text-lg">Sorry, no posts available.</p>
            </div>
        )
    }

    return (
        <section className="animate-slide-up">
            {/* Section header */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight"
                    style={{
                        background: 'linear-gradient(135deg, #f9fafb, #d1d5db)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    Latest Posts
                </h2>
                <div className="mt-2 h-0.5 w-20 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
                />
            </div>

            <ul className="w-full list-none p-0 space-y-4">
                {posts.map((post, i) => (
                    <ListItem key={post.id} post={post} index={i} />
                ))}
            </ul>
        </section>
    )
}