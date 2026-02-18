"use client"
import Link from "next/link"
import { FaYoutube, FaTwitter, FaGithub, FaLaptop } from "react-icons/fa"

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10"
            style={{
                background: 'rgba(13, 13, 20, 0.8)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
            }}
        >
            <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Brand */}
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tight transition-all duration-300 hover:scale-105"
                    style={{
                        background: 'linear-gradient(135deg, #a78bfa, #818cf8, #67e8f9)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    Satyam Revgade
                </Link>

                {/* Social Icons */}
                <div className="flex items-center gap-5">
                    {[
                        { href: "https://www.youtube.com/@DaveGrayTeachesCode", icon: <FaYoutube />, label: "YouTube", color: "#ff4444" },
                        { href: "https://courses.davegray.codes/", icon: <FaLaptop />, label: "Courses", color: "#a78bfa" },
                        { href: "https://github.com/gitdagray", icon: <FaGithub />, label: "GitHub", color: "#e5e7eb" },
                        { href: "https://twitter.com/yesdavidgray", icon: <FaTwitter />, label: "Twitter", color: "#38bdf8" },
                    ].map(({ href, icon, label, color }) => (
                        <Link
                            key={label}
                            href={href}
                            aria-label={label}
                            className="text-2xl text-gray-400 transition-all duration-300 hover:scale-125 hover:-translate-y-0.5"
                            style={{ '--hover-color': color } as React.CSSProperties}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.color = color;
                                (e.currentTarget as HTMLElement).style.filter = `drop-shadow(0 0 8px ${color}80)`;
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.color = '';
                                (e.currentTarget as HTMLElement).style.filter = '';
                            }}
                        >
                            {icon}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}