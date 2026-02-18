import Posts from "./components/Posts"
import MyProfilePic from './components/MyProfilePic'

export const revalidate = 86400;

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 pb-20">
      <MyProfilePic />

      {/* Hero welcome text */}
      <div className="text-center mt-8 mb-16 animate-fade-in">
        <p className="text-4xl sm:text-5xl font-bold tracking-tight">
          Hello and Welcome{' '}
          <span className="inline-block animate-bounce">👋</span>
        </p>
        <p className="mt-3 text-2xl sm:text-3xl font-semibold">
          I&apos;m{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #818cf8, #67e8f9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Satyam
          </span>
          .
        </p>
        <p className="mt-4 text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
          A developer sharing thoughts, tutorials, and ideas through this blog.
        </p>

        {/* Decorative divider */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-violet-500/60" />
          <div className="w-2 h-2 rounded-full bg-violet-500/60" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-violet-500/60" />
        </div>
      </div>

      {/* @ts-expect-error Async Server Component */}
      <Posts />
    </div>
  )
}
