"use client";

export default function WaveCubes() {
  const gridSize = 15; // 15x15 = 225 cubes
  const totalCubes = gridSize * gridSize;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-hidden opacity-30">
      {/* 
        The container is tilted using CSS 3D transforms (rotateX and rotateZ) 
        to give it an isometric perspective.
      */}
      <div 
        className="grid gap-2 md:gap-3 w-[150vw] h-[150vw] md:w-[70vw] md:h-[70vw] max-w-[800px] max-h-[800px]"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          transform: "rotateX(60deg) rotateZ(-45deg) translateY(-10%)",
          transformStyle: "preserve-3d",
        }}
      >
        {Array.from({ length: totalCubes }).map((_, i) => {
          const x = i % gridSize;
          const y = Math.floor(i / gridSize);
          
          // Calculate a delay based on distance from the center to make a circular wave
          const distanceFromCenter = Math.sqrt(
            Math.pow(x - gridSize / 2, 2) + Math.pow(y - gridSize / 2, 2)
          );
          const delay = distanceFromCenter * 0.15;

          return (
            <div
              key={i}
              className="wave-cube bg-[#c56a4e] rounded-sm shadow-[0_0_10px_rgba(197,106,78,0.5)]"
              style={{ animationDelay: `${delay}s` }}
            />
          );
        })}
      </div>
    </div>
  );
                                                }
