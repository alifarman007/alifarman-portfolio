export default function AvailabilityChip({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 ${className}`}>
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-pulse opacity-75"></span>
        <span className="relative inline-flex h-2 w-2 rounded-full bg-status-pulse"></span>
      </span>
      <span className="font-mono text-[0.6875rem] leading-relaxed tracking-[0.12em] uppercase text-accent">
        Open to AI Engineer roles — UAE / KSA onsite (relocation-ready) · Remote worldwide
      </span>
    </div>
  );
}
