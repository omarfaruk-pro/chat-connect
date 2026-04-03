

export function Stats() {
    const stats = [
        { value: "10K+", label: "Messages Sent" },
        { value: "1K+", label: "Active Users" },
        { value: "99.9%", label: "Uptime" }
    ];

    return (
        <section className="py-20 grid md:grid-cols-3 text-center gap-6 overflow-hidden">
            {stats.map((s, i) => (
                <div key={i} className="hover:scale-105 duration-200 ">
                    <h3 className="text-3xl font-bold">{s.value}</h3>
                    <p className="text-gray-400">{s.label}</p>
                </div>
            ))}
        </section>
    );
}