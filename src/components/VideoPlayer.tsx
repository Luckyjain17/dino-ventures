import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { formatTime, getYouTubeId } from '../utils/helpers';
import type { Video, Category } from '../types';

interface VideoPlayerProps {
  video: Video;
  category: Category;
  relatedVideos: Video[];
  onClose: () => void;
  onVideoSelect: (video: Video) => void;
  onMinimize: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  video,
  category,
  relatedVideos,
  onClose,
  onVideoSelect,
  onMinimize,
}) => {
  const [showControls, setShowControls] = useState(true);
  const [showRelatedList, setShowRelatedList] = useState(false);
  const [controlsTimeout, setControlsTimeout] = useState<NodeJS.Timeout | null>(null);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 300], [1, 0]);
  const scale = useTransform(y, [0, 300], [1, 0.8]);

  const videoId = getYouTubeId(video.mediaUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1`;

  useEffect(() => {
    resetControlsTimeout();
    return () => {
      if (controlsTimeout) clearTimeout(controlsTimeout);
    };
  }, []);

  const resetControlsTimeout = () => {
    if (controlsTimeout) clearTimeout(controlsTimeout);
    setShowControls(true);
    const timeout = setTimeout(() => setShowControls(false), 3000);
    setControlsTimeout(timeout);
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.y > 150) {
      onMinimize();
    }
  };

  const toggleRelatedList = () => {
    setShowRelatedList(!showRelatedList);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        style={{ y, opacity }}
        className="relative h-full flex flex-col"
        onMouseMove={resetControlsTimeout}
        onTouchStart={resetControlsTimeout}
      >
        {/* Header */}
        <motion.div
          className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/80 to-transparent"
          initial={{ y: -100 }}
          animate={{ y: showControls ? 0 : -100 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="control-button"
              aria-label="Close player"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2">
              <img src={category.iconUrl} alt={category.name} className="w-5 h-5" />
              <span className="text-sm font-semibold text-shadow">{category.name}</span>
            </div>
          </div>
        </motion.div>

        {/* Video Container */}
        <motion.div
          className="flex-1 relative bg-black"
          style={{ scale }}
        >
          <iframe
            src={embedUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={video.title}
          />

          {/* Drag indicator */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/30 rounded-full" />
        </motion.div>

        {/* Video Info & Controls */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black via-black/95 to-transparent"
          initial={{ y: 100 }}
          animate={{ y: showControls ? 0 : 100 }}
          transition={{ duration: 0.3 }}
        >
          <div className="p-4 space-y-4">
            {/* Title */}
            <div>
              <h2 className="text-lg font-bold text-shadow line-clamp-2">
                {video.title}
              </h2>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={toggleRelatedList}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="text-sm font-semibold">Related ({relatedVideos.length})</span>
              </button>

              <div className="flex items-center gap-2">
                <button className="control-button" aria-label="Share">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Videos List */}
        {showRelatedList && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[60vh] video-list-container overflow-hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30 }}
          >
            <div className="h-full overflow-y-auto no-scrollbar p-4 pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Related Videos</h3>
                <button
                  onClick={() => setShowRelatedList(false)}
                  className="text-sm text-indigo-400 hover:text-indigo-300"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3">
                {relatedVideos.map((relatedVideo, index) => (
                  <motion.div
                    key={relatedVideo.slug}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      onVideoSelect(relatedVideo);
                      setShowRelatedList(false);
                    }}
                    className="flex gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group"
                  >
                    <div className="relative w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={relatedVideo.thumbnailUrl}
                        alt={relatedVideo.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm line-clamp-2 mb-1">
                        {relatedVideo.title}
                      </h4>
                      <span className="text-xs text-gray-400">{category.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default VideoPlayer;
