export default function Frame() {
  return (
    <div className="p-6 rounded-2xl border" style={{ 
      borderColor: '#69d21a', 
      backgroundColor: 'rgba(105, 210, 26, 0.05)'
    }}>
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#69d21a' }}>
            <span className="text-white text-sm font-bold">✓</span>
          </div>
        </div>
        <p className="leading-relaxed text-black/80" style={{ fontSize: '14px' }}>
          After conducting A/B testing with several users from the previous test, everyone agreed that the whiteboard option was much clearer, more modern, and more intuitive, as it allowed users to interact, make decisions, and visualise immediately.
        </p>
      </div>
    </div>
  );
}