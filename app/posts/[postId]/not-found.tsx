import Link from "next/link"

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
            {/* 404 number */}
            <p
                className="text-[8rem] sm:text-[10rem] font-black leading-none select-none"
                style={{
                    background: 'linear-gradient(135deg, #7c3aed40, #4f46e540)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}
            >
                404
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-100 mt-2 mb-3">
                Post Not Found
            </h1>
            <p className="text-gray-400 mb-8 max-w-sm">
                Sorry, the post you&apos;re looking for doesn&apos;t exist or may have been moved.
            </p>

            <Link
                href="/"
                className="btn-primary inline-flex items-center gap-2"
            >
                ← Back to Home
            </Link>
        </div>
    )
}