import React from 'react';
import { Calendar, CloudRain, Pause, Play, RefreshCw, RotateCcw } from 'lucide-react';
import type { RainViewerMetadata } from '@/src/maps/adapters/rainviewerService';
import type { TranslationDict } from '@/src/i18n';
import { cn } from '@/src/lib/utils';

interface TimeOverlayControlsProps {
  showRainViewer: boolean;
  rainviewerMeta: RainViewerMetadata | null;
  rainviewerFrameIndex: number;
  isRadarPlaying: boolean;
  onFrameIndexChange: (idx: number) => void;
  onToggleRadarPlay: () => void;
  onRefreshRainViewer: () => void;
  showGibsDate: boolean;
  gibsDate: string;
  onGibsDateChange: (date: string) => void;
  t: TranslationDict;
  isMobile: boolean;
}

export const TimeOverlayControls: React.FC<TimeOverlayControlsProps> = ({
  showRainViewer,
  rainviewerMeta,
  rainviewerFrameIndex,
  isRadarPlaying,
  onFrameIndexChange,
  onToggleRadarPlay,
  onRefreshRainViewer,
  showGibsDate,
  gibsDate,
  onGibsDateChange,
  t,
  isMobile,
}) => {
  if (!showRainViewer && !showGibsDate) return null;

  const frames = rainviewerMeta ? [...rainviewerMeta.past, ...rainviewerMeta.nowcast] : [];
  const activeFrame = frames[Math.max(0, Math.min(frames.length - 1, rainviewerFrameIndex))];

  return (
    <div
      className={cn(
        'absolute z-[890] flex flex-col gap-2 pointer-events-none',
        isMobile ? 'top-16 left-3 right-16' : 'top-16 left-4 max-w-sm'
      )}
    >
      {/* RainViewer Live Weather Radar Player */}
      {showRainViewer && (
        <div className="pointer-events-auto bg-[#111115]/94 backdrop-blur-xl border border-sky-500/35 rounded-2xl p-3 shadow-2xl space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-sky-300 flex items-center gap-1.5">
              <CloudRain className="w-3.5 h-3.5" />
              {t.time_radar_title}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-zinc-300 tabular-nums">
                {activeFrame
                  ? new Date(activeFrame.time * 1000).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : 'Loading...'}
              </span>
              <button
                onClick={onRefreshRainViewer}
                title="Refresh radar frames"
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {frames.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={onToggleRadarPlay}
                aria-label={isRadarPlaying ? 'Pause radar' : 'Play radar'}
                className="w-7 h-7 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 flex items-center justify-center shrink-0 cursor-pointer"
              >
                {isRadarPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <input
                type="range"
                min={0}
                max={frames.length - 1}
                value={Math.min(frames.length - 1, rainviewerFrameIndex)}
                onChange={(e) => onFrameIndexChange(Number(e.target.value))}
                className="flex-1 accent-sky-400 cursor-pointer"
              />
              <span className="text-[10px] font-mono text-zinc-400 tabular-nums w-9 text-right">
                {rainviewerFrameIndex + 1}/{frames.length}
              </span>
            </div>
          )}
        </div>
      )}

      {/* NASA GIBS Date Selector */}
      {showGibsDate && (
        <div className="pointer-events-auto bg-[#111115]/94 backdrop-blur-xl border border-amber-500/35 rounded-2xl p-3 shadow-2xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            <span>NASA GIBS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="date"
              value={gibsDate === 'default' ? '' : gibsDate}
              onChange={(e) => onGibsDateChange(e.target.value || 'default')}
              className="bg-black/60 border border-white/15 rounded-lg px-2 py-1 text-[11px] font-mono text-white focus:outline-none focus:border-amber-500/60"
            />
            <button
              onClick={() => onGibsDateChange('default')}
              title="Latest available date (default)"
              className={cn(
                'px-2 py-1 rounded-lg text-[10px] font-bold border flex items-center gap-1 cursor-pointer',
                gibsDate === 'default'
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              )}
            >
              <RotateCcw className="w-3 h-3" />
              {t.time_latest}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
