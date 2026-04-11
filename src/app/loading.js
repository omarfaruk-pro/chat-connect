export default function Loading() {
  return (
    <div className="min-h-125 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        
        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>

        <p className="text-base font-semibold text-gray-400 tracking-wide">
          Loading...
        </p>

      </div>
    </div>
  );
}