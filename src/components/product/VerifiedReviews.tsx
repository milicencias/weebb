import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  isVerified: boolean;
  helpful: number;
  notHelpful: number;
  userReaction?: 'helpful' | 'notHelpful';
}

interface VerifiedReviewsProps {
  productId: string;
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

const VerifiedReviews: React.FC<VerifiedReviewsProps> = ({
  productId,
  reviews,
  averageRating,
  totalReviews
}) => {
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'highest' | 'lowest'>('recent');
  const [filter, setFilter] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [userReactions, setUserReactions] = useState<Record<string, 'helpful' | 'notHelpful'>>({});

  // Calcular distribución de estrellas
  const ratingDistribution = Array(5).fill(0);
  reviews.forEach(review => {
    ratingDistribution[5 - review.rating]++;
  });

  // Ordenar y filtrar reseñas
  const sortedAndFilteredReviews = [...reviews]
    .filter(review => filter === null || review.rating === filter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'helpful':
          return b.helpful - a.helpful;
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

  // Mostrar solo las primeras 3 reseñas si showAll es false
  const displayedReviews = showAll ? sortedAndFilteredReviews : sortedAndFilteredReviews.slice(0, 3);

  // Manejar reacción a una reseña
  const handleReaction = (reviewId: string, reaction: 'helpful' | 'notHelpful') => {
    // Actualizar estado local
    setUserReactions(prev => {
      const newReactions = { ...prev };
      
      // Si el usuario ya reaccionó de la misma manera, eliminar la reacción
      if (prev[reviewId] === reaction) {
        delete newReactions[reviewId];
      } else {
        // Si no, establecer la nueva reacción
        newReactions[reviewId] = reaction;
      }
      
      return newReactions;
    });
    
    // Aquí se podría implementar una llamada a la API para guardar la reacción
  };

  // Renderizar estrellas
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            fill={star <= rating ? 'currentColor' : 'none'}
            className={star <= rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Reseñas de clientes</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Resumen de calificaciones */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-4">
            <div className="text-3xl font-bold mr-2">{averageRating.toFixed(1)}</div>
            <div>
              {renderStars(Math.round(averageRating))}
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {totalReviews} {totalReviews === 1 ? 'reseña' : 'reseñas'}
              </div>
            </div>
          </div>
          
          {/* Distribución de estrellas */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = ratingDistribution[5 - stars];
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              
              return (
                <div key={stars} className="flex items-center">
                  <button
                    className="flex items-center mr-2 text-sm hover:underline"
                    onClick={() => setFilter(filter === stars ? null : stars)}
                  >
                    {stars} {stars === 1 ? 'estrella' : 'estrellas'}
                  </button>
                  <div className="flex-grow h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="ml-2 text-sm text-gray-500 dark:text-gray-400 w-8 text-right">
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
          
          {filter !== null && (
            <button
              className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline"
              onClick={() => setFilter(null)}
            >
              Mostrar todas las reseñas
            </button>
          )}
        </div>
        
        {/* Opciones de ordenamiento */}
        <div className="md:col-span-2">
          <div className="flex flex-wrap justify-between items-center mb-4">
            <div className="mb-2 md:mb-0">
              <label htmlFor="sort-reviews" className="text-sm font-medium mr-2">
                Ordenar por:
              </label>
              <select
                id="sort-reviews"
                className="border border-gray-300 dark:border-gray-700 rounded-md text-sm p-1 bg-white dark:bg-gray-800"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="recent">Más recientes</option>
                <option value="helpful">Más útiles</option>
                <option value="highest">Mayor calificación</option>
                <option value="lowest">Menor calificación</option>
              </select>
            </div>
            
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Mostrando {displayedReviews.length} de {sortedAndFilteredReviews.length} reseñas
              </span>
            </div>
          </div>
          
          {/* Lista de reseñas */}
          <div className="space-y-4">
            {displayedReviews.length > 0 ? (
              displayedReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="flex items-center">
                        {renderStars(review.rating)}
                        {review.isVerified && (
                          <div className="ml-2 flex items-center text-green-600 dark:text-green-400 text-xs">
                            <CheckCircle size={12} className="mr-1" />
                            Compra verificada
                          </div>
                        )}
                      </div>
                      <h4 className="font-medium mt-1">{review.title}</h4>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(review.date).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-3">{review.comment}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Por {review.userName}
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <button
                        className={`flex items-center text-sm ${
                          userReactions[review.id] === 'helpful'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                        onClick={() => handleReaction(review.id, 'helpful')}
                      >
                        <ThumbsUp size={14} className="mr-1" />
                        <span>
                          {review.helpful + (userReactions[review.id] === 'helpful' ? 1 : 0)}
                        </span>
                      </button>
                      
                      <button
                        className={`flex items-center text-sm ${
                          userReactions[review.id] === 'notHelpful'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                        onClick={() => handleReaction(review.id, 'notHelpful')}
                      >
                        <ThumbsDown size={14} className="mr-1" />
                        <span>
                          {review.notHelpful + (userReactions[review.id] === 'notHelpful' ? 1 : 0)}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <AlertCircle size={32} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 dark:text-gray-400">
                  No se encontraron reseñas {filter ? `con ${filter} estrellas` : ''}
                </p>
              </div>
            )}
          </div>
          
          {/* Botón para mostrar más reseñas */}
          {sortedAndFilteredReviews.length > 3 && (
            <button
              className="mt-4 w-full py-2 border border-gray-300 dark:border-gray-700 rounded-md flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? (
                <>
                  <ChevronUp size={16} className="mr-1" />
                  Mostrar menos reseñas
                </>
              ) : (
                <>
                  <ChevronDown size={16} className="mr-1" />
                  Mostrar todas las reseñas ({sortedAndFilteredReviews.length})
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifiedReviews;