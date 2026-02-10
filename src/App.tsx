import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import VideoPlayer from './components/VideoPlayer';
import MiniPlayer from './components/MiniPlayer';
import { videoData } from './data/videos';
import type { Video, CategoryWithVideos } from './types';

type ViewMode = 'home' | 'player' | 'minimized';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [currentCategorySlug, setCurrentCategorySlug] = useState<string>('');

  const handleVideoClick = (video: Video, categorySlug: string) => {
    setCurrentVideo(video);
    setCurrentCategorySlug(categorySlug);
    setViewMode('player');
  };

  const handleClosePlayer = () => {
    setViewMode('home');
    setCurrentVideo(null);
    setCurrentCategorySlug('');
  };

  const handleMinimizePlayer = () => {
    setViewMode('minimized');
  };

  const handleExpandMiniPlayer = () => {
    setViewMode('player');
  };

  const handleCloseMiniPlayer = () => {
    setViewMode('home');
    setCurrentVideo(null);
    setCurrentCategorySlug('');
  };

  const handleVideoSelect = (video: Video) => {
    setCurrentVideo(video);
  };

  // Get current category data
  const getCurrentCategory = () => {
    return videoData.categories.find(
      (cat) => cat.category.slug === currentCategorySlug
    );
  };

  // Get related videos (same category, excluding current video)
  const getRelatedVideos = (): Video[] => {
    const categoryData = getCurrentCategory();
    if (!categoryData || !currentVideo) return [];
    
    return categoryData.contents.filter(
      (video) => video.slug !== currentVideo.slug
    );
  };

  const currentCategory = getCurrentCategory();

  return (
    <div className="app">
      {/* Home Page */}
      {(viewMode === 'home' || viewMode === 'minimized') && (
        <HomePage
          categories={videoData.categories}
          onVideoClick={handleVideoClick}
        />
      )}

      {/* Full-Screen Video Player */}
      <AnimatePresence mode="wait">
        {viewMode === 'player' && currentVideo && currentCategory && (
          <VideoPlayer
            key={currentVideo.slug}
            video={currentVideo}
            category={currentCategory.category}
            relatedVideos={getRelatedVideos()}
            onClose={handleClosePlayer}
            onVideoSelect={handleVideoSelect}
            onMinimize={handleMinimizePlayer}
          />
        )}
      </AnimatePresence>

      {/* Mini Player */}
      <AnimatePresence>
        {viewMode === 'minimized' && currentVideo && currentCategory && (
          <MiniPlayer
            video={currentVideo}
            category={currentCategory.category}
            onExpand={handleExpandMiniPlayer}
            onClose={handleCloseMiniPlayer}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
