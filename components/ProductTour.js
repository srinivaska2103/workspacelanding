'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  FolderKanban,
  Maximize2,
  MessageSquare,
  Pause,
  Play,
  TrendingUp,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { tourChapters } from '../config/productTour';
import { Reveal } from './Motion';

const chapterIcons = {
  ceo: TrendingUp,
  hr: Users,
  project: FolderKanban,
  employee: ClipboardList,
  chat: MessageSquare,
  attendance: Clock,
};

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function ProductTour() {
  const [activeId, setActiveId] = useState(tourChapters[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoAvailable, setVideoAvailable] = useState(true);

  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  const activeChapter = tourChapters.find((c) => c.id === activeId) || tourChapters[0];

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setVideoAvailable(true);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [activeId]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || !videoAvailable) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    video.currentTime = ratio * duration;
    setProgress(ratio * 100);
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section className="bg-[#faf8fd] py-20 md:py-28" id="solutions">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#e7ddf7] bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#6b14cf] uppercase">
            Product Tour
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#160e22] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Work Simple.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5c546a] sm:text-lg">
            Explore how Freelance Workspace brings your entire business together.
          </p>
        </Reveal>

        {/* 6 Clickable Chapters */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Product tour chapters"
        >
          {tourChapters.map((chapter) => {
            const Icon = chapterIcons[chapter.id] || Briefcase;
            const active = chapter.id === activeId;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(chapter.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#7c16e8] text-white shadow-md shadow-[#7c16e8]/25'
                    : 'border border-[#e4ddf0] bg-white text-[#4a465d] hover:border-[#cbb6ee] hover:bg-[#f5eeff] hover:text-[#5b10b5]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{chapter.title}</span>
              </button>
            );
          })}
        </div>

        {/* 16:9 Video Player */}
        <div
          ref={playerContainerRef}
          className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-[#e2d4f6] bg-[#160e22] shadow-2xl shadow-[#7c16e8]/10"
        >
          <div className="relative aspect-video w-full bg-[#160e22]">
            <video
              ref={videoRef}
              key={activeChapter.videoSrc}
              src={activeChapter.videoSrc}
              muted={isMuted}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                setCurrentTime(vid.currentTime);
                if (vid.duration) {
                  setProgress((vid.currentTime / vid.duration) * 100);
                }
              }}
              onEnded={() => setIsPlaying(false)}
              onError={() => setVideoAvailable(false)}
              onClick={togglePlay}
              className={`h-full w-full cursor-pointer object-cover ${
                videoAvailable ? 'block' : 'hidden'
              }`}
            />

            {/* Subtle Chapter Title Overlay */}
            <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#a855f7]" />
              <span>{activeChapter.title}</span>
            </div>

            {/* Polished Poster / Placeholder when .mp4 is not yet added */}
            {!videoAvailable && (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f1333] via-[#160e22] to-[#271544] p-6 text-center text-white sm:p-10">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-[#d8b4fe]">
                  Video Asset Pending: {activeChapter.videoSrc}
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  {activeChapter.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm text-white/75 sm:text-base">
                  {activeChapter.description}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 text-left sm:grid-cols-2">
                  {activeChapter.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/90 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#a855f7]" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Player Controls Bar */}
          <div className="flex flex-col gap-2.5 border-t border-white/10 bg-[#1a102b] px-4 py-3 text-white sm:px-5">
            {/* Progress Bar */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Video progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              onClick={handleSeek}
              className="group relative h-1.5 w-full cursor-pointer rounded-full bg-white/20"
            >
              <div
                className="h-full rounded-full bg-[#9333ea] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!videoAvailable}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#7c16e8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  disabled={!videoAvailable}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#7c16e8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <span className="text-xs font-medium text-white/70">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-[#7c16e8]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Chapter Title & Description */}
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <h3 className="text-lg font-bold text-[#160e22]">{activeChapter.title}</h3>
          <p className="mt-1 text-sm text-[#5c546a]">{activeChapter.description}</p>
        </div>
      </div>
    </section>
  );
}
