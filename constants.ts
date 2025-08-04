import { BlockType, BlockData } from './types';

export const BLOCK_COLORS = [
  { name: 'yellow', value: 'bg-yellow-200/80 border-yellow-400 dark:bg-yellow-900/60 dark:border-yellow-700', ring: 'ring-yellow-400' },
  { name: 'blue', value: 'bg-blue-200/80 border-blue-400 dark:bg-blue-900/60 dark:border-blue-700', ring: 'ring-blue-400' },
  { name: 'green', value: 'bg-green-200/80 border-green-400 dark:bg-green-900/60 dark:border-green-700', ring: 'ring-green-400' },
  { name: 'pink', value: 'bg-pink-200/80 border-pink-400 dark:bg-pink-900/60 dark:border-pink-700', ring: 'ring-pink-400' },
  { name: 'purple', value: 'bg-purple-200/80 border-purple-400 dark:bg-purple-900/60 dark:border-purple-700', ring: 'ring-purple-400' },
  { name: 'indigo', value: 'bg-indigo-200/80 border-indigo-400 dark:bg-indigo-900/60 dark:border-indigo-700', ring: 'ring-indigo-400' },
];

export const DEFAULT_NOTE_BLOCK_CONFIG: Pick<BlockData, 'type' | 'title' | 'content' | 'tags' | 'color' | 'size' | 'isMinimized'> = {
  type: BlockType.NOTE,
  title: 'Nueva Nota',
  content: '',
  tags: ['Día 1'],
  color: 'bg-yellow-200/80 border-yellow-400 dark:bg-yellow-900/60 dark:border-yellow-700',
  size: { width: 320, height: 280 },
  isMinimized: false,
};

export const DEFAULT_MAP_BLOCK_CONFIG: Pick<BlockData, 'type' | 'title' | 'content' | 'tags' | 'color' | 'size' | 'isMinimized' | 'mapState'> = {
  type: BlockType.MAP,
  title: 'Nuevo Mapa',
  content: '', // Empty for image upload
  tags: ['Ubicación'],
  color: 'bg-blue-200/80 border-blue-400 dark:bg-blue-900/60 dark:border-blue-700',
  size: { width: 400, height: 350 },
  isMinimized: false,
  mapState: {
    zoom: 1,
    viewOffset: { x: 0, y: 0 },
    annotations: [],
    routes: [],
    images: [],
  }
};