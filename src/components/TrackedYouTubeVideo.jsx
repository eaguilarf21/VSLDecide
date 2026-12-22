import { useEffect, useRef } from 'react';

const progressMilestones = [25, 50, 75, 100];
let youtubeApi;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);

  youtubeApi ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      resolve(window.YT);
      previousReady?.();
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = reject;
    document.head.append(script);
  });

  return youtubeApi;
}

export default function TrackedYouTubeVideo({ videoId, title, loading }) {
  const container = useRef(null);

  useEffect(() => {
    const url = new URL(`https://www.youtube.com/embed/${encodeURIComponent(videoId)}`);
    url.search = new URLSearchParams({
      rel: '0',
      enablejsapi: '1',
      origin: window.location.origin,
    });

    // The YouTube API owns the iframe after initialization and can remove it.
    const iframe = document.createElement('iframe');
    iframe.src = url.href;
    iframe.title = title;
    iframe.loading = loading ?? 'eager';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.className = 'absolute inset-0 h-full w-full border-0';
    container.current.append(iframe);

    let active = true;
    let player;
    let progressTimer;
    let started = false;
    let nextMilestone = 0;

    function track(eventName) {
      window.ttq?.track?.(eventName, {
        content_id: videoId,
        content_name: title,
      });
    }

    function recordProgress(percentage) {
      while (percentage >= progressMilestones[nextMilestone]) {
        track(`VslVideoProgress${progressMilestones[nextMilestone]}`);
        nextMilestone += 1;
      }
    }

    function sampleProgress(target) {
      if (!isExpectedVideo(target)) return;
      const duration = target.getDuration();
      if (duration > 0) {
        // Reserve 100% for YouTube's ended event.
        recordProgress(Math.min(99, 100 * target.getCurrentTime() / duration));
      }
    }

    function isExpectedVideo(target) {
      const playingUrl = new URL(target.getVideoUrl(), url.origin);
      return playingUrl.searchParams.get('v') === videoId;
    }

    loadYouTubeApi().then((YT) => {
      if (!active) return;

      player = new YT.Player(iframe, {
        events: {
          onStateChange({ data, target }) {
            if (!active) return;
            clearInterval(progressTimer);
            if (!isExpectedVideo(target)) return;

            if (data === YT.PlayerState.PLAYING) {
              if (!started) {
                started = true;
                track('VslVideoStart');
              }
              if (nextMilestone < progressMilestones.length) {
                sampleProgress(target);
                progressTimer = setInterval(() => sampleProgress(target), 1000);
              }
            } else if (started && data === YT.PlayerState.ENDED) {
              recordProgress(100);
            } else if (started && data === YT.PlayerState.PAUSED) {
              sampleProgress(target);
            }
          },
        },
      });
    }).catch(() => {
      // The embedded video can still play if the tracking API is blocked.
    });

    return () => {
      active = false;
      clearInterval(progressTimer);
      player?.destroy();
      iframe.remove();
    };
  }, [videoId, title, loading]);

  return <div ref={container} className="absolute inset-0" />;
}
