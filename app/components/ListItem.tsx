"use client"
import Link from "next/link"
import getFormattedDate from "@/lib/getFormattedDate"

type Props = {
    post: Meta
    index?: number
}

export default function ListItem({ post, index = 0 }: Props) {
    const { id, title, date } = post
    const formattedDate = getFormattedDate(date)

    return (
        <li
            className="animate-slide-up"
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
        >
            <Link
                href={`/posts/${id}`}
                className="group block p-5 rounded-2xl border border-white/8 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(8px)',
                }}
                onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(124, 58, 237, 0.08)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(124, 58, 237, 0.35)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(124, 58, 237, 0.15)';
                }}
                onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
            >
                <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-gray-100 group-hover:text-violet-300 transition-colors duration-300 leading-snug">
                        {title}
                    </h3>
                    {/* Arrow */}
                    <span className="text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all duration-300 text-xl mt-0.5 flex-shrink-0">
                        →
                    </span>
                </div>
                <p className="mt-2 text-xs text-gray-500 font-medium tracking-wide uppercase">
                    {formattedDate}
                </p>
            </Link>
        </li>
    )
}