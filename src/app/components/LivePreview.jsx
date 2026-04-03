

export function LivePreview() {
    return (
        <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
            <div>
                <h2 className="text-3xl font-bold mb-4">Live Chat Preview</h2>
                <p className="text-gray-400">Experience smooth real-time conversation with instant updates.</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-2xl">
                <p>👤 User A: Hi 👋</p>
                <p className="text-right">👤 User B: Hello!</p>
                <p>👤 User A: How are you?</p>
            </div>
        </section>
    );
}