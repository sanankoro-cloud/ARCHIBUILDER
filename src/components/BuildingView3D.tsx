import React, { useState } from 'react';
import { BuildingElement } from '../types';

interface BuildingView3DProps {
  elements: BuildingElement[];
  onElementSelect?: (id: string) => void;
  selectedElement?: string | null;
}

export const BuildingView3D: React.FC<BuildingView3DProps> = ({ elements, onElementSelect, selectedElement }) => {
  const [rotationY, setRotationY] = useState(-35);
  const [rotationX, setRotationX] = useState(55);
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setRotationY(prev => prev + dx * 0.5);
      setRotationX(prev => Math.max(20, Math.min(80, prev - dy * 0.3)));
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getRoomHeight = (el: BuildingElement): number => {
    if (el.type === 'room') return 60;
    if (el.type === 'wall') return 50;
    if (el.type === 'roof') return 80;
    return 30;
  };

  const getElementColor3D = (el: BuildingElement): string => {
    if (el.type === 'room') {
      return el.color || '#fef3c7';
    }
    if (el.type === 'wall') return '#9ca3af';
    if (el.type === 'door') return '#92400e';
    if (el.type === 'window') return '#93c5fd';
    if (el.type === 'roof') return '#991b1b';
    return el.color || '#d1d5db';
  };

  const getTopColor = (color: string): string => {
    // Lighten the color for the top face
    return color;
  };

  const getSideColor = (color: string): string => {
    // Darken the color for side faces
    const hex = color.replace('#', '');
    const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 40);
    const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 40);
    const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 40);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const getFrontColor = (color: string): string => {
    const hex = color.replace('#', '');
    const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 20);
    const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 20);
    const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 20);
    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <div className="relative w-full h-full min-h-[500px] bg-gradient-to-b from-sky-100 via-sky-50 to-green-100 rounded-xl overflow-hidden select-none">
      {/* Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <div className="bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg border">
          <p className="text-xs font-medium text-gray-600 mb-2">🎮 Contrôles 3D</p>
          <div className="space-y-2">
            <div>
              <label className="text-xs text-gray-500">Rotation horizontale</label>
              <input
                type="range"
                min="-180"
                max="180"
                value={rotationY}
                onChange={(e) => setRotationY(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">Inclinaison</label>
              <input
                type="range"
                min="20"
                max="80"
                value={rotationX}
                onChange={(e) => setRotationX(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500">Zoom</label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
        <button
          onClick={() => { setRotationY(-35); setRotationX(55); setZoom(1); }}
          className="bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-lg border text-xs font-medium text-gray-600 hover:bg-white transition-colors"
        >
          🔄 Réinitialiser la vue
        </button>
      </div>

      {/* Info badge */}
      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-lg border">
        <p className="text-xs text-gray-600">
          🏠 {elements.length} élément{elements.length > 1 ? 's' : ''} • Glissez pour tourner
        </p>
      </div>

      {/* 3D Scene */}
      <div
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative"
          style={{
            transformStyle: 'preserve-3d',
            transform: `scale(${zoom}) rotateX(${rotationX}deg) rotateZ(${rotationY}deg)`,
            transition: isDragging ? 'none' : 'transform 0.3s ease',
          }}
        >
          {/* Ground plane */}
          <div
            className="absolute"
            style={{
              width: '600px',
              height: '500px',
              left: '-300px',
              top: '-250px',
              transform: 'translateZ(-2px)',
              background: 'linear-gradient(135deg, #86efac 0%, #4ade80 50%, #22c55e 100%)',
              borderRadius: '8px',
              boxShadow: '0 0 60px rgba(0,0,0,0.1)',
            }}
          />

          {/* Grid on ground */}
          <div
            className="absolute"
            style={{
              width: '600px',
              height: '500px',
              left: '-300px',
              top: '-250px',
              transform: 'translateZ(-1px)',
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Building elements as 3D boxes */}
          {elements.map((el) => {
            const height = getRoomHeight(el);
            const color = getElementColor3D(el);
            const isSelected = selectedElement === el.id;
            const offsetX = el.x - 400;
            const offsetY = el.y - 300;

            return (
              <div
                key={el.id}
                className="absolute cursor-pointer"
                onClick={(e) => { e.stopPropagation(); onElementSelect?.(el.id); }}
                style={{
                  width: `${el.width}px`,
                  height: `${el.height}px`,
                  left: `${offsetX}px`,
                  top: `${offsetY}px`,
                  transformStyle: 'preserve-3d',
                  transform: 'translateZ(0px)',
                }}
              >
                {/* Top face */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: getTopColor(color),
                    transform: `translateZ(${height}px)`,
                    border: isSelected ? '2px solid #3b82f6' : '1px solid rgba(0,0,0,0.1)',
                    borderRadius: el.type === 'room' ? '2px' : '0',
                    boxShadow: isSelected ? '0 0 10px rgba(59,130,246,0.5)' : 'none',
                  }}
                />

                {/* Front face */}
                <div
                  className="absolute"
                  style={{
                    width: `${el.width}px`,
                    height: `${height}px`,
                    bottom: '0',
                    left: '0',
                    backgroundColor: getFrontColor(color),
                    transform: `rotateX(-90deg) translateZ(0px)`,
                    transformOrigin: 'bottom',
                    border: '1px solid rgba(0,0,0,0.1)',
                  }}
                />

                {/* Right face */}
                <div
                  className="absolute"
                  style={{
                    width: `${el.height}px`,
                    height: `${height}px`,
                    top: '0',
                    right: '0',
                    backgroundColor: getSideColor(color),
                    transform: `rotateY(90deg) translateZ(0px)`,
                    transformOrigin: 'right',
                    border: '1px solid rgba(0,0,0,0.1)',
                  }}
                />

                {/* Left face */}
                <div
                  className="absolute"
                  style={{
                    width: `${el.height}px`,
                    height: `${height}px`,
                    top: '0',
                    left: '0',
                    backgroundColor: getSideColor(color),
                    transform: `rotateY(-90deg) translateZ(${el.width}px)`,
                    transformOrigin: 'left',
                    border: '1px solid rgba(0,0,0,0.1)',
                    opacity: 0.9,
                  }}
                />

                {/* Back face */}
                <div
                  className="absolute"
                  style={{
                    width: `${el.width}px`,
                    height: `${height}px`,
                    top: '0',
                    left: '0',
                    backgroundColor: getFrontColor(color),
                    transform: `rotateX(90deg) translateZ(${el.height}px)`,
                    transformOrigin: 'top',
                    border: '1px solid rgba(0,0,0,0.1)',
                    opacity: 0.85,
                  }}
                />

                {/* Label on top */}
                {el.type === 'room' && (
                  <div
                    className="absolute flex items-center justify-center pointer-events-none"
                    style={{
                      width: `${el.width}px`,
                      height: `${el.height}px`,
                      transform: `translateZ(${height + 1}px)`,
                    }}
                  >
                    <span className="text-[9px] font-medium text-gray-700 bg-white/70 px-1.5 py-0.5 rounded">
                      {el.label}
                    </span>
                  </div>
                )}

                {/* Door indicator */}
                {el.type === 'door' && (
                  <div
                    className="absolute flex items-center justify-center pointer-events-none"
                    style={{
                      width: `${el.width}px`,
                      height: `${el.height}px`,
                      transform: `translateZ(${height + 1}px)`,
                    }}
                  >
                    <span className="text-lg">🚪</span>
                  </div>
                )}

                {/* Window indicator */}
                {el.type === 'window' && (
                  <div
                    className="absolute flex items-center justify-center pointer-events-none"
                    style={{
                      width: `${el.width}px`,
                      height: `${el.height}px`,
                      transform: `translateZ(${height + 1}px)`,
                    }}
                  >
                    <span className="text-lg">🪟</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sky gradient overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-sky-200/30 to-transparent" style={{ zIndex: 0 }} />
    </div>
  );
};
