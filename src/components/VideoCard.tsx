import React from 'react';
import { motion } from 'framer-motion';
import type { Video, Category } from '../types';

interface VideoCardProps {
  video: Video;
  category: Category;
  onClick: () => void;
  index: number;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, category, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onClick={onClick}
      className="video-card group"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Play icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/80 backdrop-blur-sm text-xs font-semibold">
          Video
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-start gap-2">
          <img 
            src={category.iconUrl} 
            alt={category.name}
            className="w-5 h-5 mt-0.5 flex-shrink-0"
          />
          <h3 className="font-semibold text-sm line-clamp-2 leading-snug text-shadow">
            {video.title}
          </h3>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="category-badge">
            {category.name}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
