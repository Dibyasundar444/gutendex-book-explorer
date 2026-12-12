export function SkeletonGrid({ viewMode }) {
    const placeholders = Array.from({ length: 8 }, (_, idx) => idx);

    if (viewMode === "list") {
        return (
            <div className="space-y-3">
                {placeholders.map((item) => (
                    <div
                        key={item}
                        className="flex animate-pulse gap-4 rounded-xl border border-[#E6DFD5] bg-white p-4"
                    >
                        <div className="h-28 w-20 shrink-0 rounded-lg bg-[#F3EDE4]" />
                        <div className="flex-1 space-y-2.5 py-1">
                            <div className="h-4 w-2/3 rounded bg-[#F3EDE4]" />
                            <div className="h-3.5 w-1/3 rounded bg-[#F3EDE4]" />
                            <div className="h-3 w-1/2 rounded bg-[#F3EDE4]" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {placeholders.map((item) => (
                <div
                    key={item}
                    className="animate-pulse overflow-hidden rounded-xl border border-[#E6DFD5] bg-white"
                >
                    <div className="aspect-[3/4] w-full bg-[#F3EDE4]" />
                    <div className="space-y-2 p-3.5">
                        <div className="h-4 w-5/6 rounded bg-[#F3EDE4]" />
                        <div className="h-3 w-1/2 rounded bg-[#F3EDE4]" />
                    </div>
                </div>
            ))}
        </div>
    );
}