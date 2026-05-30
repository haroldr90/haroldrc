import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.08);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  // Array of ambient chill music tracks - using reliable CDN sources
  const musicTracks = [
    'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3', // Lofi Study by FASSounds
    'https://cdn.pixabay.com/audio/2022/03/10/audio_4de3c72d1c.mp3', // Chill Abstract Intention by Coma Media
    'https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3', // Good Night by FASSounds
    'https://cdn.pixabay.com/audio/2023/02/28/audio_298fc362f5.mp3', // Deep Ambient Meditation by Lexin Music
    'https://cdn.pixabay.com/audio/2022/01/18/audio_c879c089ba.mp3', // Ambient Piano by Ashot-Danielyan
  ];

  const getRandomTrack = () => {
    let newIndex = Math.floor(Math.random() * musicTracks.length);
    while (newIndex === currentTrackIndex && musicTracks.length > 1) {
      newIndex = Math.floor(Math.random() * musicTracks.length);
    }
    setCurrentTrackIndex(newIndex);
    return musicTracks[newIndex];
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set initial random track
    const initialTrack = getRandomTrack();
    audio.src = initialTrack;
    audio.volume = 0.08;
    audio.crossOrigin = 'anonymous';
    setVolume(0.08);

    let hasPlayed = false;

    // Aggressive autoplay handler - try multiple times
    const attemptAutoplay = async () => {
      if (hasPlayed) return;

      try {
        audio.muted = false; // Ensure not muted
        await audio.play();
        hasPlayed = true;
        setIsPlaying(true);
        console.log('✅ Music started automatically');
      } catch (err) {
        console.log('⚠️ Autoplay blocked - will retry on interaction');
        
        // Fallback: play on any user interaction
        const playOnInteraction = async () => {
          if (hasPlayed) return;
          
          try {
            await audio.play();
            hasPlayed = true;
            setIsPlaying(true);
            console.log('✅ Music started after user interaction');
            cleanup();
          } catch (e) {
            console.error('Play failed:', e);
          }
        };

        const cleanup = () => {
          ['click', 'touchstart', 'keydown', 'mousemove', 'scroll'].forEach(event => {
            document.removeEventListener(event, playOnInteraction);
          });
        };

        // Listen for any interaction
        ['click', 'touchstart', 'keydown', 'mousemove', 'scroll'].forEach(event => {
          document.addEventListener(event, playOnInteraction, { once: true, passive: true });
        });
      }
    };

    // Event handlers
    const onLoadedData = () => {
      console.log('Audio loaded, attempting autoplay...');
      attemptAutoplay();
    };
    
    const onCanPlay = () => {
      console.log('Audio can play, attempting autoplay...');
      attemptAutoplay();
    };
    
    const onCanPlayThrough = () => {
      console.log('Audio can play through, attempting autoplay...');
      attemptAutoplay();
    };
    
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    
    const onEnded = () => {
      const nextTrack = getRandomTrack();
      audio.src = nextTrack;
      audio.load();
      audio.play().catch(() => console.log('Next track waiting'));
    };

    const onError = (e: Event) => {
      const target = e.target as HTMLAudioElement;
      if (target.error) {
        console.error('Audio error:', target.error.code);
        
        // Try next track on error
        setTimeout(() => {
          const nextTrack = getRandomTrack();
          audio.src = nextTrack;
          audio.load();
        }, 1000);
      }
    };

    // Attach listeners
    audio.addEventListener('loadeddata', onLoadedData);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('canplaythrough', onCanPlayThrough);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    // Load audio and try immediate autoplay
    audio.load();
    
    // Try to play immediately (some browsers allow this)
    setTimeout(() => attemptAutoplay(), 100);
    setTimeout(() => attemptAutoplay(), 500);
    setTimeout(() => attemptAutoplay(), 1000);

    return () => {
      audio.removeEventListener('loadeddata', onLoadedData);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('canplaythrough', onCanPlayThrough);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        await audio.play();
      }
    } catch (error) {
      console.error('Playback error:', error);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    
    if (volume > 0) {
      setVolume(0);
      audioRef.current.volume = 0;
    } else {
      setVolume(0.08);
      audioRef.current.volume = 0.08;
    }
  };

  // Audio wave animation bars
  const WaveBar = ({ delay }: { delay: number }) => (
    <motion.div
      className="w-0.5 bg-[#435670] rounded-full"
      animate={isPlaying ? {
        height: ['8px', '16px', '8px', '12px', '8px'],
      } : {
        height: '4px'
      }}
      transition={{
        duration: 1.2,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut'
      }}
    />
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="opacity-30 hover:opacity-100 transition-opacity duration-300 relative bg-white/40 dark:bg-white/10 backdrop-blur-2xl rounded-full px-4 py-2.5 shadow-2xl border border-white/20 dark:border-white/20 flex items-center gap-3 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-br before:from-white/40 before:to-transparent before:pointer-events-none">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="relative z-10 w-8 h-8 rounded-full bg-[#435670]/90 hover:bg-[#435670] backdrop-blur-sm transition-all flex items-center justify-center group shadow-lg"
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.div
                key="pause"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                <Pause className="w-3.5 h-3.5 text-white fill-white" />
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Audio Wave Visualization */}
        <div className="relative z-10 flex items-center gap-0.5 h-5">
          <WaveBar delay={0} />
          <WaveBar delay={0.1} />
          <WaveBar delay={0.2} />
          <WaveBar delay={0.3} />
          <WaveBar delay={0.15} />
        </div>

        {/* Volume Control */}
        <div 
          className="relative z-10"
          onMouseEnter={() => setShowVolumeSlider(true)}
          onMouseLeave={() => setShowVolumeSlider(false)}
        >
          <button
            onClick={toggleMute}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
            aria-label={volume > 0 ? 'Mute' : 'Unmute'}
          >
            {volume > 0 ? (
              <Volume2 className="w-3.5 h-3.5 text-[#2B2A2C] dark:text-white" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#2B2A2C] dark:text-white" />
            )}
          </button>

          {/* Volume Slider */}
          <AnimatePresence>
            {showVolumeSlider && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white/40 dark:bg-white/10 backdrop-blur-2xl rounded-full shadow-2xl border border-white/20 dark:border-white/20 px-3 py-2 flex items-center gap-2 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-br before:from-white/40 before:to-transparent before:pointer-events-none"
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="relative z-10 w-20 h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#435670] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#435670] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:shadow-lg"
                  style={{
                    background: `linear-gradient(to right, #435670 0%, #435670 ${volume * 100}%, rgba(0,0,0,0.1) ${volume * 100}%, rgba(0,0,0,0.1) 100%)`
                  }}
                />
                <span className="relative z-10 text-[10px] tracking-[0.1em] uppercase font-medium text-black/60 dark:text-white/60 min-w-[28px] text-right">
                  {Math.round(volume * 100)}%
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        preload="auto"
        playsInline
      />
    </motion.div>
  );
}