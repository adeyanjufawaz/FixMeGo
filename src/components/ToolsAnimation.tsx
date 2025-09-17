import React, { useEffect, useState } from 'react';
import { 
  Wrench, 
  Hammer, 
  Plus, 
  Drill, 
  Scissors, 
  PaintBucket, 
  Ruler, 
  Zap,
  Settings,
  Cog,
  Bolt,
  HardHat
} from 'lucide-react';

interface Tool {
  id: number;
  icon: React.ComponentType<any>;
  size: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  opacity: number;
  rotation: number;
}

const ToolsAnimation: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);

  const toolIcons = [
    Wrench, Hammer, Plus, Drill, Scissors, 
    PaintBucket, Ruler, Zap, Settings, Cog, Bolt, HardHat
  ];

  useEffect(() => {
    // Generate random tool properties
    const newTools = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      icon: toolIcons[Math.floor(Math.random() * toolIcons.length)],
      size: Math.random() * 20 + 16, // 16-36px
      left: Math.random() * 100, // 0-100%
      animationDuration: Math.random() * 18 + 15, // 15-33s (slower for better visibility)
      animationDelay: Math.random() * 12, // 0-12s
      opacity: Math.random() * 0.2 + 0.1, // 0.1-0.3 (slightly more visible)
      rotation: Math.random() * 180 - 90, // -90 to 90 degrees initial rotation
    }));
    setTools(newTools);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes toolFall {
            0% {
              transform: translateY(-100px) translateX(0px) rotate(var(--initial-rotation)) scale(0.3);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            15% {
              transform: translateY(10vh) translateX(5px) rotate(calc(var(--initial-rotation) + 45deg)) scale(1);
            }
            85% {
              opacity: 1;
            }
            95% {
              opacity: 0.5;
            }
            100% {
              transform: translateY(calc(100vh + 100px)) translateX(40px) rotate(calc(var(--initial-rotation) + 270deg)) scale(0.7);
              opacity: 0;
            }
          }
          
          .tool-fall {
            animation: toolFall linear infinite;
          }
        `}
      </style>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-5">
        {tools.map((tool) => {
          const ToolIcon = tool.icon;
          return (
            <div
              key={tool.id}
              className="absolute tool-fall"
              style={{
                left: `${tool.left}%`,
                animationDuration: `${tool.animationDuration}s`,
                animationDelay: `${tool.animationDelay}s`,
                top: '-100px',
                '--initial-rotation': `${tool.rotation}deg`,
              } as React.CSSProperties}
            >
              <div
                className="flex items-center justify-center rounded-lg backdrop-blur-sm"
                style={{
                  width: `${tool.size + 8}px`,
                  height: `${tool.size + 8}px`,
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, ${tool.opacity * 0.9}) 0%, 
                    rgba(59, 130, 246, ${tool.opacity * 0.7}) 50%, 
                    rgba(6, 182, 212, ${tool.opacity * 0.5}) 100%)`,
                  boxShadow: `
                    0 4px 12px rgba(59, 130, 246, ${tool.opacity * 0.4}),
                    inset 0 1px 3px rgba(255, 255, 255, ${tool.opacity * 0.7}),
                    0 0 8px rgba(6, 182, 212, ${tool.opacity * 0.3})
                  `,
                  border: `1px solid rgba(255, 255, 255, ${tool.opacity * 0.5})`,
                }}
              >
                <ToolIcon 
                  size={tool.size} 
                  className="text-white"
                  style={{ 
                    opacity: tool.opacity * 4,
                    filter: `drop-shadow(0 2px 4px rgba(0, 0, 0, ${tool.opacity * 2})) drop-shadow(0 0 6px rgba(59, 130, 246, ${tool.opacity * 0.5}))`,
                  }} 
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ToolsAnimation;