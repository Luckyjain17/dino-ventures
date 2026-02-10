import React from 'react';
import { motion } from 'framer-motion';
import type { Video, Category } from '../types';
import { getYouTubeId } from '../utils/helpers';

interface MiniPlayerProps {
  video: Video;
  category: Category;
  onExpand: () => void;
  onClose: () => void;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({ video, category, onExpand, onClose }) => {
  const videoId = getYouTubeId(video.mediaUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&controls=0`;

  return (
    <motion.div
      className="mini-player"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ type: 'spring', damping: 25 }}
    >
      <div className="flex items-center gap-3 p-3">
        {/* Video Thumbnail/Preview */}
        <div
          onClick={onExpand}
          className="relative w-24 aspect-video rounded-lg overflow-hidden flex-shrink-0 cursor-pointer group"
        >
          <iframe
            src={embedUrl}
            className="w-full h-full pointer-events-none"
            allow="autoplay"
            title={video.title}
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 14l5-5 5 5z"/>
            </svg>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0" onClick={onExpand}>
          <div className="flex items-center gap-1.5 mb-1">
            <img src={category.iconUrl} alt={category.name} className="w-4 h-4" />
            <span className="text-xs text-indigo-400 font-semibold">{category.name}</span>
          </div>
          <h3 className="text-sm font-semibold line-clamp-2 leading-tight cursor-pointer hover:text-indigo-300 transition-colors">
            {video.title}
          </h3>
        </div>

        {/* Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center flex-shrink-0 transition-colors"
          aria-label="Close mini player"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

export default MiniPlayer;
