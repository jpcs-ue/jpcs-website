import React, { useMemo, useState, useRef } from 'react';
import { X, Download, Smartphone, Maximize, Square, Check } from 'lucide-react';
import { toPng } from 'html-to-image';
import ScrollReveal from '../ui/ScrollReveal';
import ScheduleGrid from './ScheduleGrid';
import { type ScheduleEntry } from '../../utils/fileParsers';
import { THEMES } from './constants';
import { buildScheduleExportLayout } from '../../utils/scheduleExportLayout';

interface ScheduleConfig {
  theme: string;
  font: string;
  startHour: number;
  endHour: number;
  activeDays: string[];
}

interface ExportModalProps {
  entries: ScheduleEntry[];
  config: ScheduleConfig;
  onClose: () => void;
}

type ExportQuality = 'fast' | 'balanced' | 'high';

const PRESETS = [
  { id: 'wallpaper', name: 'Phone Wallpaper', icon: Smartphone, width: 1080, height: 1920, description: 'Optimized for mobile lockscreens' },
  { id: 'square', name: 'Social Square', icon: Square, width: 1080, height: 1080, description: 'Perfect for Instagram or Discord' },
  { id: 'standard', name: 'Standard View', icon: Maximize, width: 1920, height: 1080, description: 'Full desktop resolution' },
  { id: 'custom', name: 'Custom Resolution', icon: Maximize, width: 1280, height: 720, description: 'Define your own dimensions' },
];

const MIN_EXPORT_DIMENSION = 480;
const MAX_EXPORT_DIMENSION = 4096;
const QUALITY_OPTIONS: { id: ExportQuality; name: string; hint: string }[] = [
  { id: 'fast', name: 'Fast', hint: 'Lower file size and quickest render' },
  { id: 'balanced', name: 'Balanced', hint: 'Recommended quality/speed mix' },
  { id: 'high', name: 'High', hint: 'Sharper export, slower on large sizes' }
];

function getPixelRatioForQuality(mode: ExportQuality, megapixels: number): number {
  const baseRatio = mode === 'fast' ? 1.2 : mode === 'balanced' ? 1.6 : 2;

  if (megapixels >= 8) {
    return Math.min(baseRatio, mode === 'high' ? 1.45 : mode === 'balanced' ? 1.3 : 1.15);
  }

  if (megapixels >= 5) {
    return Math.min(baseRatio, mode === 'high' ? 1.65 : mode === 'balanced' ? 1.5 : 1.2);
  }

  if (megapixels >= 3) {
    return Math.min(baseRatio, mode === 'high' ? 1.85 : mode === 'balanced' ? 1.7 : 1.25);
  }

  return baseRatio;
}

const ExportModal: React.FC<ExportModalProps> = ({ entries, config, onClose }) => {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [customWidth, setCustomWidth] = useState(1280);
  const [customHeight, setCustomHeight] = useState(720);
  const [autoCompact, setAutoCompact] = useState(true);
  const [exportQuality, setExportQuality] = useState<ExportQuality>('balanced');
  const [isExporting, setIsExporting] = useState(false);
  const [exportDone, setExportDone] = useState(false);
  const [previewScale, setPreviewScale] = useState(1);
  const exportRef = useRef<HTMLDivElement>(null);
  const previewViewportRef = useRef<HTMLDivElement>(null);

  const normalizedCustomWidth = Number.isFinite(customWidth) ? Math.round(customWidth) : 0;
  const normalizedCustomHeight = Number.isFinite(customHeight) ? Math.round(customHeight) : 0;
  const isCustomInvalid = selectedPreset.id === 'custom' && (
    normalizedCustomWidth < MIN_EXPORT_DIMENSION ||
    normalizedCustomHeight < MIN_EXPORT_DIMENSION ||
    normalizedCustomWidth > MAX_EXPORT_DIMENSION ||
    normalizedCustomHeight > MAX_EXPORT_DIMENSION
  );

  const currentWidth = selectedPreset.id === 'custom' ? normalizedCustomWidth : selectedPreset.width;
  const currentHeight = selectedPreset.id === 'custom' ? normalizedCustomHeight : selectedPreset.height;
  const isWallpaper = selectedPreset.id === 'wallpaper';
  const activeTheme = THEMES[config.theme as keyof typeof THEMES] || THEMES.default;
  const outputMegapixels = (currentWidth * currentHeight) / 1000000;

  const exportLayout = useMemo(() => {
    return buildScheduleExportLayout({
      width: currentWidth,
      height: currentHeight,
      kind: selectedPreset.id as 'wallpaper' | 'square' | 'standard' | 'custom',
      activeDayCount: config.activeDays.length,
      startHour: config.startHour,
      endHour: config.endHour,
    });
  }, [
    currentHeight,
    currentWidth,
    selectedPreset.id,
    config.activeDays.length,
    config.startHour,
    config.endHour
  ]);

  const useCompactExport = autoCompact && (exportLayout.compactRecommended || !exportLayout.canFit);
  const canExport = !isCustomInvalid && (exportLayout.canFit || (useCompactExport && exportLayout.canFitCompact));
  const selectedPixelRatio = getPixelRatioForQuality(exportQuality, outputMegapixels);

  React.useLayoutEffect(() => {
    const updatePreviewScale = () => {
      if (previewViewportRef.current && currentWidth > 0 && currentHeight > 0) {
        const availableWidth = previewViewportRef.current.clientWidth;
        const availableHeight = previewViewportRef.current.clientHeight;

        if (availableWidth > 0 && availableHeight > 0) {
          setPreviewScale(Math.min(availableWidth / currentWidth, availableHeight / currentHeight));
        }
      }
    };

    const observer = new ResizeObserver(updatePreviewScale);

    if (previewViewportRef.current) {
      observer.observe(previewViewportRef.current);
    }

    updatePreviewScale();
    document.fonts?.ready.then(updatePreviewScale).catch(() => undefined);

    return () => observer.disconnect();
  }, [currentWidth, currentHeight]);

  const renderFrame = (mode: 'export' | 'preview') => {
    const isExportFrame = mode === 'export';
    const isStandard = selectedPreset.id === 'standard';

    return (
      <div 
        ref={isExportFrame ? exportRef : undefined} 
        style={{
          width: `${currentWidth}px`,
          height: `${currentHeight}px`,
          backgroundColor: activeTheme.bg || '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Header - consistently styled per mode */}
        <div
          className="text-center px-12 shrink-0"
          style={{
            height: `${exportLayout.headerHeight}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div className={`text-[var(--primary)] font-heading tracking-[0.4em] uppercase mb-2 opacity-80 ${isWallpaper ? 'text-sm' : 'text-xs'}`}>
            Weekly Schedule
          </div>
          <div className={`text-[var(--foreground)] font-title font-bold ${isWallpaper ? 'text-5xl' : isStandard ? 'text-3xl' : 'text-2xl'}`}>
            My Classes
          </div>
        </div>

        {/* Content Area - True 1:1 mapped area for schedule bounds */}
        <div 
          className="relative grow shrink-0 w-full"
          style={{ height: `${exportLayout.contentHeight}px` }}
        >
          <div
            style={{
              position: 'absolute',
              width: `${exportLayout.scheduleNaturalWidth}px`,
              height: `${exportLayout.scheduleNaturalHeight}px`,
              // Absolute position from true layout config: center within the bounds minus padding constraints
              left: `${(currentWidth - exportLayout.scheduleRenderWidth) / 2}px`,
              top: `${(exportLayout.contentHeight - exportLayout.scheduleRenderHeight) / 2}px`,
              transform: `scale(${exportLayout.scheduleScale})`,
              transformOrigin: 'top left'
            }}
          >
            <ScheduleGrid
              entries={entries}
              config={config}
              isReadOnly={true}
              exportMode={true}
              compactMode={useCompactExport}
              exportLayout={exportLayout.grid}
            />
          </div>
        </div>

        {/* Footer - consistently styled per mode */}
        <div
          className="text-center shrink-0"
          style={{
            height: `${exportLayout.footerHeight}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div className={`font-logo tracking-[0.5em] text-[var(--foreground-muted)] opacity-40 ${isWallpaper ? 'text-sm' : 'text-xs'}`}>
            JPCS - UE MANILA
          </div>
        </div>
      </div>
    );
  };

  const handleExport = async () => {
    if (!exportRef.current || !canExport) return;
    
    setIsExporting(true);
    try {
      await document.fonts?.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      
      const dataUrl = await toPng(exportRef.current, {
        quality: 1.0,
        pixelRatio: selectedPixelRatio,
        backgroundColor: activeTheme.bg || '#ffffff',
        width: currentWidth,
        height: currentHeight,
        cacheBust: true
      });
      
      const link = document.createElement('a');
      link.download = `jpcs-schedule-${selectedPreset.id}-${exportQuality}-${new Date().getTime()}.png`;
      link.href = dataUrl;
      link.click();
      
      setExportDone(true);
      setTimeout(() => setExportDone(false), 3000);
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <ScrollReveal animation="fade-up" className="w-full max-w-6xl bg-[var(--background)] border border-[var(--border)] shadow-2xl overflow-hidden flex flex-col md:flex-row h-[95vh]">
        {/* Sidebar / Controls */}
        <div className="w-full md:w-80 border-r border-[var(--border)] p-6 flex flex-col bg-[var(--surface)]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-heading text-lg font-bold text-[var(--foreground)] tracking-tight">Export Schedule</h3>
            <button onClick={onClose} className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4 flex-1">
            <label className="text-[10px] uppercase font-heading text-[var(--foreground-muted)] tracking-widest opacity-70">Resolution Preset</label>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setSelectedPreset(preset)}
                className={`w-full p-4 border text-left transition-all flex items-start gap-4 rounded-sm ${selectedPreset.id === preset.id ? 'border-[var(--primary)] bg-[var(--primary)]/10' : 'border-[var(--border)] hover:border-[var(--foreground-muted)]'}`}
              >
                <div className={`p-2.5 rounded-md ${selectedPreset.id === preset.id ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary)]/20' : 'bg-[var(--background)] text-[var(--foreground-muted)]'}`}>
                  <preset.icon size={20} />
                </div>
                <div className="min-w-0">
                  <div className={`text-xs font-heading font-bold truncate ${selectedPreset.id === preset.id ? 'text-[var(--foreground)]' : 'text-[var(--foreground-muted)]'}`}>{preset.name}</div>
                  <div className="text-[10px] text-[var(--foreground-muted)] mt-1 opacity-80">
                    {preset.id === 'custom' ? `${customWidth}x${customHeight}px` : `${preset.width}x${preset.height}px`}
                  </div>
                </div>
              </button>
            ))}

            {selectedPreset.id === 'custom' && (
              <div className="grid grid-cols-2 gap-3 mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-bold text-[var(--foreground-muted)] opacity-60">Width</label>
                  <input 
                    type="number" 
                    value={customWidth} 
                    min={MIN_EXPORT_DIMENSION}
                    max={MAX_EXPORT_DIMENSION}
                    onChange={(e) => setCustomWidth(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[var(--background)] border border-[var(--border)] p-2 text-xs focus:ring-1 focus:ring-[var(--primary)] outline-none rounded-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-bold text-[var(--foreground-muted)] opacity-60">Height</label>
                  <input 
                    type="number" 
                    value={customHeight} 
                    min={MIN_EXPORT_DIMENSION}
                    max={MAX_EXPORT_DIMENSION}
                    onChange={(e) => setCustomHeight(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-[var(--background)] border border-[var(--border)] p-2 text-xs focus:ring-1 focus:ring-[var(--primary)] outline-none rounded-sm"
                  />
                </div>
              </div>
            )}

            <label className="flex items-center gap-2 mt-2 text-[10px] font-heading uppercase tracking-widest text-[var(--foreground-muted)] opacity-80">
              <input
                type="checkbox"
                checked={autoCompact}
                onChange={(e) => setAutoCompact(e.target.checked)}
                className="accent-[var(--primary)]"
              />
              Auto-compact dense exports
            </label>

            <div className="mt-2 space-y-2">
              <div className="text-[10px] font-heading uppercase tracking-widest text-[var(--foreground-muted)] opacity-80">
                Export Quality
              </div>
              <div className="grid gap-2">
                {QUALITY_OPTIONS.map((quality) => (
                  <button
                    key={quality.id}
                    onClick={() => setExportQuality(quality.id)}
                    type="button"
                    className={`w-full text-left p-2 border rounded-sm transition-colors ${exportQuality === quality.id ? 'border-[var(--primary)] bg-[var(--primary)]/10' : 'border-[var(--border)] hover:border-[var(--foreground-muted)]'}`}
                  >
                    <div className="text-[11px] font-heading font-bold text-[var(--foreground)]">{quality.name}</div>
                    <div className="text-[10px] text-[var(--foreground-muted)] opacity-90">{quality.hint}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-relaxed text-[var(--foreground-muted)]">
              Output: <strong>{currentWidth}x{currentHeight}</strong> ({outputMegapixels.toFixed(2)} MP), pixel ratio <strong>{selectedPixelRatio.toFixed(2)}</strong>
            </div>
          </div>

          {isCustomInvalid && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-[10px] text-red-400 leading-relaxed rounded-sm">
              <strong>Resolution Error:</strong> Custom width and height must be between {MIN_EXPORT_DIMENSION}px and {MAX_EXPORT_DIMENSION}px.
            </div>
          )}

          {!isCustomInvalid && !canExport && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-[10px] text-red-400 leading-relaxed rounded-sm animate-pulse">
              <strong>Fit Warning:</strong> This schedule is too dense for the selected size while preserving readability. Increase resolution or reduce active hours.
            </div>
          )}

          {!isCustomInvalid && canExport && useCompactExport && (
            <div className="mt-4 p-3 bg-sky-500/10 border border-sky-500/20 text-[10px] text-sky-300 leading-relaxed rounded-sm">
              <strong>Compact Mode:</strong> Secondary details are minimized for better readability in dense layouts.
            </div>
          )}

          {!isCustomInvalid && canExport && exportLayout.lowReadability && !useCompactExport && (
            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-400 leading-relaxed rounded-sm">
              <strong>Readability Warning:</strong> Layout was compressed to fit this resolution. Text remains visible but may appear compact.
            </div>
          )}

          {!isCustomInvalid && canExport && exportLayout.compressedRows && !exportLayout.lowReadability && !useCompactExport && (
            <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 leading-relaxed rounded-sm">
              <strong>Fit Optimized:</strong> Rows were compressed to preserve readability for this export size.
            </div>
          )}

          {outputMegapixels >= 6 && (
            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-400 leading-relaxed rounded-sm">
              <strong>Performance Note:</strong> Large exports may take longer. Fast or Balanced mode is recommended for smoother rendering.
            </div>
          )}

          <button 
            onClick={handleExport}
            disabled={isExporting || !canExport}
            className="w-full btn btn-primary py-4 flex items-center justify-center gap-3 font-heading text-xs uppercase tracking-[0.2em] mt-6 shadow-xl"
          >
            {exportDone ? (
              <><Check size={18} /> Ready!</>
            ) : isExporting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Download size={18} /> Save PNG</>
            )}
          </button>
        </div>

        {/* Preview Area */}
        <div className="flex-1 bg-[#0a0a0a] p-8 overflow-hidden flex items-center justify-center relative">
          <div className="absolute top-6 left-8 text-[10px] font-heading text-white/30 uppercase tracking-[0.3em] z-10">
            Export Preview ({currentWidth}x{currentHeight})
          </div>
          
          <div className="opacity-0 pointer-events-none absolute -top-[5000px] left-0 overflow-hidden">
            {renderFrame('export')}
          </div>

          {/* Scaled UI Preview Container */}
          <div
            ref={previewViewportRef}
            className="relative flex items-center justify-center"
            style={{ 
              height: '100%',
              width: '100%',
              maxHeight: '90%',
              maxWidth: '90%'
            }}
          >
            {/* Frame with Phone Border Styling (for wallpaper only) */}
            <div 
              className={`shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden relative ${isWallpaper ? 'rounded-[3.5rem] border-[14px] border-[#151515]' : 'rounded-lg'}`}
              style={{ 
                width: `${currentWidth}px`,
                height: `${currentHeight}px`,
                transform: `scale(${previewScale})`,
                transformOrigin: 'center center',
                boxShadow: isWallpaper ? 'inset 0 0 20px rgba(0,0,0,0.8), 0 0 40px rgba(0,0,0,0.3)' : 'none'
              }}
            >
              {/* Phone Notch (for wallpaper only) */}
              {isWallpaper && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#151515] rounded-b-3xl flex items-center justify-center gap-2 z-20 pointer-events-none">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
                  <div className="w-8 h-1 rounded-full bg-white/10" />
                </div>
              )}

              {/* Phone Buttons (for wallpaper only) */}
              {isWallpaper && (
                <>
                  <div className="absolute left-[-16px] top-32 w-1 h-12 bg-[#151515] rounded-l-md z-20 pointer-events-none" />
                  <div className="absolute right-[-16px] top-40 w-1 h-20 bg-[#151515] rounded-r-md z-20 pointer-events-none" />
                </>
              )}

              {/* Actual Frame Content */}
              {renderFrame('preview')}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default ExportModal;
