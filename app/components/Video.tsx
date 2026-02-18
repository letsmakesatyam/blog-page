type Props = {
    id: string
}

export default function Video({ id }: Props) {
    return (
        <div className="my-6 overflow-hidden rounded-xl border border-white/10"
            style={{
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
        >
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${id}`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                />
            </div>
        </div>
    );
}