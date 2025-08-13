import React, { useState, useEffect } from 'react';

interface AnnouncementMarqueeProps {
  announcements: string[];
  speed?: number;
  pauseOnHover?: boolean;
}

const AnnouncementMarquee: React.FC<AnnouncementMarqueeProps> = ({
  announcements,
  speed = 15,
  pauseOnHover = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Cambiar el anuncio cada pocos segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [announcements.length]);
  
  return (
    <div className="w-full bg-gradient-to-r from-blue-600 via-blue-800 to-blue-600 py-2 text-center">
      <div className="container mx-auto">
        <p className="text-white text-sm font-bold">
          {announcements[currentIndex]}
        </p>
      </div>
    </div>
  );
};

export default AnnouncementMarquee;