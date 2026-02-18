import Image from "next/image"

type Props = {
    src: string,
    alt: string,
    priority?: string,
}

export default function CustomImage({ src, alt, priority }: Props) {

    const prty = priority ? true : false

    return (
        <div className="w-full my-6 overflow-hidden rounded-xl border border-white/10 transition-all duration-300 hover:scale-[1.01] hover:shadow-2xl"
            style={{
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            }}
        >
            <Image
                className="w-full h-auto block"
                src={src}
                alt={alt}
                width={650}
                height={650}
                priority={prty}
            />
        </div>
    )
}