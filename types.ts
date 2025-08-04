
export enum BlockType {
  NOTE = 'NOTE',
  MAP = 'MAP',
}

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface MapAnnotation {
  id: string;
  position: Position;
  text: string;
}

export type LineStyle = 'solid' | 'dashed' | 'dotted';

export interface MapImage {
  id: string;
  src: string;
  position: Position;
  size: Size;
  zIndex: number;
}

export interface MapRoute {
  id:string;
  points: Position[];
  color: string;
  thickness: number;
  style: LineStyle;
}

export interface MapState {
  zoom: number;
  viewOffset: Position;
  annotations: MapAnnotation[];
  routes: MapRoute[];
  images: MapImage[];
}

export interface BlockData {
  id: string;
  type: BlockType;
  title: string;
  content: string; // For NOTE: HTML content; For MAP: base64 image data URL
  tags: string[];
  color: string;
  position: Position;
  size: Size;
  zIndex: number;
  isMinimized: boolean;
  mapState?: MapState;
}

export interface Trip {
  id: string;
  name: string;
  createdAt: string;
  blocks: BlockData[];
}