import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { FIELD_PHOTOS, FIELD_VIDEOS, toWebpUrl } from '../data/assets';
import { TranslationBundle } from '../i18n';

interface ApproachScreeningRoomProps {
  approach: TranslationBundle['home']['approach'];
}

type ApprovedPhotoKey =
  | 'heroBarnAlley'
  | 'dairyBarnCorridor'
  | 'calfHousingFacility'
  | 'ultrasoundScan'
  | 'calfTraceability'
  | 'cottonseedFeed'
  | 'founderBarnLabCoat'
  | 'founderFreestallInspection'
  | 'beefGenetics';

interface PhotoMeta {
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait';
  objectPosition: string;
}

const VIDEO_META = {
  width: 480,
  height: 664,
} as const;

const PHOTO_META: Record<ApprovedPhotoKey, PhotoMeta> = {
  heroBarnAlley: {
    width: 1600,
    height: 1200,
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  dairyBarnCorridor: {
    width: 1280,
    height: 960,
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  calfHousingFacility: {
    width: 1600,
    height: 1205,
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  ultrasoundScan: {
    width: 1600,
    height: 1200,
    orientation: 'landscape',
    objectPosition: 'object-center',
  },
  calfTraceability: {
    width: 1200,
    height: 1594,
    orientation: 'portrait',
    objectPosition: 'object-[50%_26%]',
  },
  cottonseedFeed: {
    width: 1200,
    height: 1600,
    orientation: 'portrait',
    objectPosition: 'object-center',
  },
  founderBarnLabCoat: {
    width: 960,
    height: 1280,
    orientation: 'portrait',
    objectPosition: 'object-[50%_18%]',
  },
  founderFreestallInspection: {
    width: 1026,
    height: 1446,
    orientation: 'portrait',
    objectPosition: 'object-[50%_20%]',
  },
  beefGenetics: {
    width: 702,
    height: 1235,
    orientation: 'portrait',
    objectPosition: 'object-[50%_45%]',
  },
};

interface DisciplineMediaConfig {
  primary: ApprovedPhotoKey;
  detailA: ApprovedPhotoKey;
  detailB: ApprovedPhotoKey;
  connectedIds: string[];
}

// Chapters 01 and 03 use distinct dominant photographs; Chapter 04 Detail B
// uses cottonseedFeed rather than beefGenetics so the paused video poster
// never duplicates an adjacent detail photograph.
const DISCIPLINE_MEDIA: Record<string, DisciplineMediaConfig> = {
  engineering: {
    primary: 'dairyBarnCorridor',
    detailA: 'calfHousingFacility',
    detailB: 'heroBarnAlley',
    connectedIds: ['animal_production', 'farm_management'],
  },
  animal_production: {
    primary: 'calfHousingFacility',
    detailA: 'founderFreestallInspection',
    detailB: 'calfTraceability',
    connectedIds: ['engineering', 'scientific_nutrition'],
  },
  scientific_nutrition: {
    primary: 'heroBarnAlley',
    detailA: 'cottonseedFeed',
    detailB: 'founderBarnLabCoat',
    connectedIds: ['animal_production', 'farm_management'],
  },
  farm_management: {
    primary: 'dairyBarnCorridor',
    detailA: 'calfTraceability',
    detailB: 'cottonseedFeed',
    connectedIds: ['scientific_nutrition', 'data_analysis'],
  },
  data_analysis: {
    primary: 'ultrasoundScan',
    detailA: 'founderBarnLabCoat',
    detailB: 'founderFreestallInspection',
    connectedIds: ['animal_production', 'farm_management'],
  },
};

interface CrossfadeImageProps {
  photoKey: ApprovedPhotoKey;
  alt: string;
  aspectClass: string;
}

/**
 * Mounts only the active photo plus the previous photo during cross-dissolve
 * (max 2 DOM nodes per screen instead of pre-loading every chapter upfront).
 */
const CrossfadeImage: React.FC<CrossfadeImageProps> = ({
  photoKey,
  alt,
  aspectClass,
}) => {
  const [currentKey, setCurrentKey] = useState<ApprovedPhotoKey>(photoKey);
  const [previousKey, setPreviousKey] = useState<ApprovedPhotoKey | null>(null);
  const [isIncomingVisible, setIsIncomingVisible] = useState(true);

  useEffect(() => {
    if (photoKey === currentKey) return;

    setPreviousKey(currentKey);
    setCurrentKey(photoKey);
    setIsIncomingVisible(false);

    const frame = window.requestAnimationFrame(() => {
      setIsIncomingVisible(true);
    });

    const cleanup = window.setTimeout(() => {
      setPreviousKey(null);
    }, 520);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(cleanup);
    };
  }, [photoKey, currentKey]);

  const renderLayer = (key: ApprovedPhotoKey, isCurrent: boolean) => {
    const src = FIELD_PHOTOS[key];
    const webp = toWebpUrl(src);
    const meta = PHOTO_META[key];

    return (
      <picture
        key={`${key}-${isCurrent ? 'current' : 'prev'}`}
        aria-hidden={!isCurrent}
        className={`absolute inset-0 block h-full w-full transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          isCurrent
            ? isIncomingVisible
              ? 'z-10 opacity-100'
              : 'z-10 opacity-0'
            : 'z-0 opacity-100 pointer-events-none'
        }`}
      >
        {webp && (
          <source
            srcSet={webp}
            type="image/webp"
            width={meta.width}
            height={meta.height}
          />
        )}
        <img
          src={src}
          alt={isCurrent ? alt : ''}
          width={meta.width}
          height={meta.height}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${meta.objectPosition}`}
        />
      </picture>
    );
  };

  return (
    <div className={`relative w-full overflow-hidden bg-[#040D20] ${aspectClass}`}>
      {previousKey && renderLayer(previousKey, false)}
      {renderLayer(currentKey, true)}
    </div>
  );
};

export const ApproachScreeningRoom: React.FC<ApproachScreeningRoomProps> = ({ approach }) => {
  const { screeningRoom: sr, nodes } = approach;
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualPlayOverride, setManualPlayOverride] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const attachedSrcRef = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const safeIndex = activeIndex >= 0 && activeIndex < nodes.length ? activeIndex : 0;
  const activeNode = nodes[safeIndex] ?? nodes[0];
  const mediaConfig =
    DISCIPLINE_MEDIA[activeNode.id] ?? DISCIPLINE_MEDIA.engineering;

  const detailAAspect =
    PHOTO_META[mediaConfig.detailA].orientation === 'portrait'
      ? 'aspect-[3/4]'
      : 'aspect-[4/3]';
  const detailBAspect =
    PHOTO_META[mediaConfig.detailB].orientation === 'portrait'
      ? 'aspect-[3/4]'
      : 'aspect-[4/3]';

  const connectedNodes = useMemo(
    () =>
      mediaConfig.connectedIds
        .map((id) => ({
          id,
          index: nodes.findIndex((n) => n.id === id),
          node: nodes.find((n) => n.id === id),
        }))
        .filter((item): item is { id: string; index: number; node: typeof activeNode } => Boolean(item.node)),
    [mediaConfig.connectedIds, nodes],
  );

  // Track user reduced-motion preference live
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Lazy-attach video source only when user nears #approach
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadVideo || typeof IntersectionObserver === 'undefined') {
      if (typeof IntersectionObserver === 'undefined') setShouldLoadVideo(true);
      return;
    }

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          loader.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );

    loader.observe(el);
    return () => loader.disconnect();
  }, [shouldLoadVideo]);

  // Track active visibility to pause video when outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const visibility = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );

    visibility.observe(el);
    return () => visibility.disconnect();
  }, []);

  // Ensure muted inline playback respects visibility, reduced motion, and manual Play override
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo) return;

    if (!attachedSrcRef.current) {
      attachedSrcRef.current = true;
      video.load();
    }

    const canPlay = !userPaused && (!prefersReducedMotion || manualPlayOverride);

    if (isInView && canPlay) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [isInView, shouldLoadVideo, userPaused, prefersReducedMotion, manualPlayOverride]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!shouldLoadVideo) {
      setIsInView(true);
      setUserPaused(false);
      setManualPlayOverride(true);
      setShouldLoadVideo(true);
      return;
    }

    if (video.paused) {
      setUserPaused(false);
      setManualPlayOverride(true);
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      setUserPaused(true);
      setManualPlayOverride(false);
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSelectTab = (index: number, focusTab = false) => {
    setActiveIndex(index);
    if (focusTab) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const isRtl =
      typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === nextKey) {
      event.preventDefault();
      handleSelectTab((index + 1) % nodes.length, true);
    } else if (event.key === prevKey) {
      event.preventDefault();
      handleSelectTab((index - 1 + nodes.length) % nodes.length, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      handleSelectTab(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      handleSelectTab(nodes.length - 1, true);
    }
  };

  const posterSrc = FIELD_PHOTOS.beefGenetics;
  const posterWebp = toWebpUrl(posterSrc);

  return (
    <div ref={sectionRef} className="w-full">
      {/* Top Editorial Header */}
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono-data text-xs tracking-[0.16em] text-[#D4A359] uppercase rtl:tracking-normal">
            {approach.kicker}
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#FAFAF8] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] rtl:leading-[1.2] rtl:tracking-normal">
            {approach.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {approach.intro}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-1.5 border-s border-[#D4A359]/40 ps-4 lg:items-end lg:border-s-0 lg:border-e lg:ps-0 lg:pe-4 lg:text-end">
          <span className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] tabular-nums rtl:tracking-normal">
            {activeNode.index} / {String(nodes.length).padStart(2, '0')}
          </span>
          <span className="font-mono-data text-[11px] tracking-[0.06em] text-slate-300 rtl:tracking-normal">
            {sr.roomNote}
          </span>
        </div>
      </div>

      {/* Upper Cinema Stage: Dominant Widescreen Plate + Exact Native 480:664 Vertical Video */}
      <div className="mt-8 grid items-start gap-4 md:grid-cols-12">
        {/* Screen 1: Dominant Widescreen Documentary Frame */}
        <figure className="overflow-hidden border border-white/10 bg-[#040D20] md:col-span-7 lg:col-span-8">
          <CrossfadeImage
            photoKey={mediaConfig.primary}
            alt={sr.captions[mediaConfig.primary]}
            aspectClass="aspect-[4/3] md:aspect-[4/3] lg:aspect-[16/10]"
          />
          <figcaption className="flex flex-col gap-1 border-t border-white/10 bg-[#040D20] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
            <span className="text-xs leading-relaxed text-slate-200 sm:text-sm">
              {sr.captions[mediaConfig.primary]}
            </span>
            <span className="shrink-0 font-mono-data text-[10px] tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
              {activeNode.index} · {sr.photoTag}
            </span>
          </figcaption>
        </figure>

        {/* Screen 2: Native Vertical Real Field Video (strict 480:664 ratio, never stretched) */}
        <figure className="mx-auto w-full max-w-[360px] overflow-hidden border border-white/10 bg-[#040D20] md:col-span-5 md:max-w-none lg:col-span-4 lg:max-w-[360px] lg:justify-self-end">
          <div className="relative aspect-[480/664] w-full overflow-hidden bg-[#040D20]">
            <video
              ref={videoRef}
              src={shouldLoadVideo ? FIELD_VIDEOS.fatteningBulls : undefined}
              poster={posterWebp ?? posterSrc}
              width={VIDEO_META.width}
              height={VIDEO_META.height}
              muted
              loop
              playsInline
              preload="none"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              aria-describedby="approach-video-caption"
              className="block h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#040D20] px-3.5 py-2.5 sm:px-4 sm:py-3">
            <div className="min-w-0">
              <span className="block font-mono-data text-[10px] tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
                {sr.videoTag}
              </span>
              <figcaption
                id="approach-video-caption"
                className="mt-0.5 text-xs leading-snug text-slate-200"
              >
                {sr.videoCaption}
              </figcaption>
            </div>
            <button
              type="button"
              onClick={handleTogglePlayback}
              aria-label={isPlaying ? sr.pauseVideo : sr.playVideo}
              aria-pressed={isPlaying}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/25 bg-[#061430] text-[#FAFAF8] transition-colors hover:border-[#D4A359] hover:text-[#D4A359] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 ms-0.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </figure>
      </div>

      {/* Five-Discipline Chapter Navigation */}
      <div
        role="tablist"
        aria-label={sr.tablistLabel}
        className="mt-8 grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5"
      >
        {nodes.map((node, index) => {
          const isActive = index === safeIndex;
          return (
            <button
              key={node.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`approach-tab-${node.id}`}
              aria-selected={isActive}
              aria-controls={`approach-panel-${node.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleSelectTab(index)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`group relative flex flex-col items-start gap-1.5 border-b px-4 py-4 text-start transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D4A359] lg:border-b-0 lg:border-t-2 lg:px-5 lg:py-5 ${
                isActive
                  ? 'border-[#D4A359] bg-white/[0.04] text-[#FAFAF8]'
                  : 'border-white/10 bg-transparent text-slate-300 hover:bg-white/[0.02] hover:text-[#FAFAF8] lg:border-t-transparent'
              }`}
            >
              <span
                className={`font-mono-data text-xs tabular-nums transition-colors ${
                  isActive ? 'text-[#D4A359]' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              >
                {node.index}
              </span>
              <span className="text-sm font-medium leading-snug">
                {node.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lower Exhibition Tier: Secondary Orientation-Matched Details + Scientific Relationship Panel */}
      <div
        role="tabpanel"
        id={`approach-panel-${activeNode.id}`}
        aria-labelledby={`approach-tab-${activeNode.id}`}
        className="border-t border-white/10 pt-8"
      >
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Screens 3 & 4: Full-Space Secondary Detail Frames with Discreet Below-Frame Captions */}
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:col-span-6">
            <figure className="overflow-hidden border border-white/10 bg-[#040D20]">
              <CrossfadeImage
                photoKey={mediaConfig.detailA}
                alt={sr.captions[mediaConfig.detailA]}
                aspectClass={detailAAspect}
              />
              <figcaption className="border-t border-[#D4A359]/25 bg-[#040D20] px-3.5 py-3 text-xs leading-relaxed text-slate-200">
                {sr.captions[mediaConfig.detailA]}
              </figcaption>
            </figure>

            <figure className="overflow-hidden border border-white/10 bg-[#040D20]">
              <CrossfadeImage
                photoKey={mediaConfig.detailB}
                alt={sr.captions[mediaConfig.detailB]}
                aspectClass={detailBAspect}
              />
              <figcaption className="border-t border-[#D4A359]/25 bg-[#040D20] px-3.5 py-3 text-xs leading-relaxed text-slate-200">
                {sr.captions[mediaConfig.detailB]}
              </figcaption>
            </figure>
          </div>

          {/* Active Discipline Thesis & Inputs / Connected Disciplines / Outputs */}
          <div className="flex flex-col gap-7 border-t border-white/10 pt-6 lg:col-span-6 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-8">
            <div>
              <p className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] tabular-nums rtl:tracking-normal">
                {activeNode.index} · {approach.coreLabel}
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FAFAF8] sm:text-3xl rtl:leading-[1.2] rtl:tracking-normal">
                {activeNode.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeNode.summary}
              </p>
            </div>

            <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div className="space-y-2">
                <p className="font-mono-data text-[11px] tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
                  {approach.inputsLabel}
                </p>
                <p className="text-sm leading-relaxed text-slate-200">
                  {activeNode.inputs}
                </p>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-5 sm:border-t-0 sm:border-s sm:pt-0 sm:ps-5">
                <p className="font-mono-data text-[11px] tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
                  {sr.connectedLabel}
                </p>
                <div className="flex flex-col items-start gap-2.5">
                  {connectedNodes.map(({ id, index, node }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectTab(index, true)}
                      className="inline-flex min-h-[28px] items-center gap-1.5 text-start text-sm text-slate-200 transition-colors hover:text-[#D4A359] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359]"
                    >
                      <span className="font-mono-data text-[11px] text-[#D4A359] tabular-nums">
                        {node.index}
                      </span>
                      <span className="underline decoration-white/25 underline-offset-4">
                        {node.title}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#D4A359] rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-5 sm:border-t-0 sm:border-s sm:pt-0 sm:ps-5">
                <p className="font-mono-data text-[11px] tracking-[0.14em] text-[#D4A359] uppercase rtl:tracking-normal">
                  {approach.outputsLabel}
                </p>
                <p className="text-sm leading-relaxed text-slate-200">
                  {activeNode.outputs}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
