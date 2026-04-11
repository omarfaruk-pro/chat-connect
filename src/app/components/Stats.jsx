

export function Stats() {
    const stats = [
        { value: "10K+", label: "Messages Sent" },
        { value: "1K+", label: "Active Users" },
        { value: "99.9%", label: "Uptime" }
    ];

    return (
        <section className="py-20  overflow-hidden">
            <div className="container grid sm:grid-cols-3 text-center gap-6">
                {stats.map((s, i) => (
                    <div key={i} className="hover:scale-105 duration-200 ">
                        <h3 className="text-3xl font-bold">{s.value}</h3>
                        <p className="text-gray-400">{s.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}