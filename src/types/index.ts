export interface Video {
  title: string;
  mediaUrl: string;
  mediaType: string;
  thumbnailUrl: string;
  slug: string;
}

export interface Category {
  slug: string;
  name: string;
  iconUrl: string;
}

export interface CategoryWithVideos {
  category: Category;
  contents: Video[];
}

export interface VideoData {
  categories: CategoryWithVideos[];
}

export interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isFullscreen: boolean;
  isMinimized: boolean;
  volume: number;
  isMuted: boolean;
}
