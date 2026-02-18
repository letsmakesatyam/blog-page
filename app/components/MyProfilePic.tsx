import Image from "next/image"

export default function MyProfilePic() {
    return (
        <section className="w-full flex justify-center pt-16 pb-4">
            {/* Outer glow ring */}
            <div className="relative">
                {/* Animated gradient ring */}
                <div
                    className="absolute inset-0 rounded-full animate-spin-slow"
                    style={{
                        background: 'conic-gradient(from 0deg, #7c3aed, #4f46e5, #06b6d4, #7c3aed)',
                        padding: '3px',
                        borderRadius: '50%',
                        filter: 'blur(1px)',
                    }}
                />
                {/* Glow pulse */}
                <div
                    className="absolute inset-0 rounded-full animate-glow-pulse"
                    style={{ borderRadius: '50%' }}
                />
                {/* Image container */}
                <div className="relative rounded-full p-[3px]"
                    style={{
                        background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                    }}
                >
                    <div className="rounded-full overflow-hidden bg-[#0d0d14]">
                        <Image
                            className="rounded-full block"
                            src="/images/myProfilePhoto.png"
                            width={180}
                            height={180}
                            alt="Satyam Revgade"
                            priority={true}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}