import React from 'react';
import { motion } from 'framer-motion';
import VideoCard from './VideoCard';
import type { CategoryWithVideos, Video } from '../types';

interface HomePageProps {
  categories: CategoryWithVideos[];
  onVideoClick: (video: Video, categorySlug: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ categories, onVideoClick }) => {
  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-display font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  DinoVentures
                </h1>
                <p className="text-xs text-gray-400">Video Learning Platform</p>
              </div>
            </div>

            <button className="control-button" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
        {categories.map((categoryData, categoryIndex) => (
          <motion.section
            key={categoryData.category.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 flex items-center justify-center">
                <img 
                  src={categoryData.category.iconUrl} 
                  alt={categoryData.category.name}
                  className="w-6 h-6"
                />
              </div>
              <div>
                <h2 className="text-2xl font-display font-bold text-shadow">
                  {categoryData.category.name}
                </h2>
                <p className="text-sm text-gray-400">
                  {categoryData.contents.length} videos
                </p>
              </div>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {categoryData.contents.map((video, index) => (
                <VideoCard
                  key={video.slug}
                  video={video}
                  category={categoryData.category}
                  onClick={() => onVideoClick(video, categoryData.category.slug)}
                  index={index}
                />
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default HomePage;
