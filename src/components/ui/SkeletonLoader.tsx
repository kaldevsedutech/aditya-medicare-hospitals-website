import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const SkeletonBox: React.FC<SkeletonProps> = ({ className = 'h-4 w-full' }) => (
  <div
    className={`bg-slate-800/80 rounded-xl relative overflow-hidden ${className}`}
  >
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-slate-700/30 to-transparent" />
  </div>
);

export const SkeletonHeader: React.FC = () => (
  <div className="space-y-3 p-6 glass-panel rounded-3xl bg-[#081528] border border-slate-800/80">
    <SkeletonBox className="h-4 w-32 bg-sky-500/20" />
    <SkeletonBox className="h-8 w-3/4 sm:w-1/2" />
    <SkeletonBox className="h-4 w-full max-w-xl" />
  </div>
);

export const SkeletonCard: React.FC = () => (
  <div className="p-6 glass-panel rounded-3xl bg-[#081528] border border-slate-800/80 space-y-4">
    <div className="flex items-center space-x-3">
      <SkeletonBox className="w-12 h-12 rounded-2xl shrink-0" />
      <div className="space-y-2 flex-1">
        <SkeletonBox className="h-4 w-1/3" />
        <SkeletonBox className="h-3 w-1/2" />
      </div>
    </div>
    <SkeletonBox className="h-16 w-full rounded-2xl" />
    <div className="flex justify-between items-center pt-2">
      <SkeletonBox className="h-4 w-24" />
      <SkeletonBox className="h-8 w-28 rounded-xl bg-sky-500/20" />
    </div>
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export const FullViewSkeleton: React.FC<{ type?: string }> = ({ type = 'default' }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fadeIn">
      {/* Top Banner Skeleton */}
      <div className="w-full h-48 sm:h-64 rounded-3xl glass-panel bg-[#071325] border border-slate-800 p-8 flex flex-col justify-end space-y-4 relative overflow-hidden">
        <SkeletonBox className="h-5 w-40 bg-sky-500/20" />
        <SkeletonBox className="h-10 w-2/3 sm:w-1/2" />
        <SkeletonBox className="h-4 w-full max-w-lg" />
      </div>

      {/* Stats Bar Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-5 rounded-2xl glass-panel bg-[#08162b] border border-slate-800/80 space-y-2">
            <SkeletonBox className="h-3 w-20" />
            <SkeletonBox className="h-8 w-16 bg-emerald-500/20" />
          </div>
        ))}
      </div>

      {/* Main Content Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <SkeletonHeader />
          <SkeletonGrid count={2} />
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl glass-panel bg-[#081528] border border-slate-800 space-y-4">
            <SkeletonBox className="h-6 w-3/4" />
            <SkeletonBox className="h-32 w-full" />
            <SkeletonBox className="h-10 w-full bg-sky-500/20 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
};
