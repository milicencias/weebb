import { Product } from '../types/product';
import { products } from '../data/products';

// Interfaz para los resultados de búsqueda con puntuación de relevancia
interface ScoredProduct extends Product {
  relevanceScore: number;
}

// Palabras clave comunes en español que se pueden ignorar en la búsqueda
const STOP_WORDS = [
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o', 'de', 'del', 'al', 'a', 'ante', 'bajo',
  'con', 'contra', 'desde', 'en', 'entre', 'hacia', 'hasta', 'para', 'por', 'según', 'sin', 'sobre', 'tras'
];

// Función para normalizar texto (quitar acentos, convertir a minúsculas, etc.)
const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
};

// Función para dividir la consulta en palabras clave significativas
const extractKeywords = (query: string): string[] => {
  const normalizedQuery = normalizeText(query);
  const words = normalizedQuery.split(/\s+/);
  return words.filter(word => word.length > 2 && !STOP_WORDS.includes(word));
};

// Función para calcular la puntuación de relevancia de un producto para una consulta
const calculateRelevanceScore = (product: Product, keywords: string[]): number => {
  if (!keywords.length) return 0;
  
  let score = 0;
  const normalizedTitle = normalizeText(product.title);
  const normalizedCategory = normalizeText(product.category);
  const normalizedTags = product.tags ? product.tags.map(tag => normalizeText(tag)) : [];
  
  // Puntuación por coincidencia exacta en el título (mayor peso)
  keywords.forEach(keyword => {
    // Coincidencia exacta en el título (mayor peso)
    if (normalizedTitle === keyword) score += 100;
    
    // Título comienza con la palabra clave
    if (normalizedTitle.startsWith(keyword)) score += 50;
    
    // Palabra clave está en el título
    if (normalizedTitle.includes(keyword)) score += 30;
    
    // Coincidencia en categoría
    if (normalizedCategory === keyword) score += 25;
    if (normalizedCategory.includes(keyword)) score += 15;
    
    // Coincidencia en etiquetas
    if (normalizedTags.includes(keyword)) score += 20;
    if (normalizedTags.some(tag => tag.includes(keyword))) score += 10;
    
    // Coincidencia parcial (para palabras largas)
    if (keyword.length > 4) {
      if (normalizedTitle.split(' ').some(word => word.includes(keyword) || keyword.includes(word))) score += 5;
    }
  });
  
  return score;
};

// Función principal para buscar productos por texto
export const searchProducts = (query: string): Product[] => {
  if (!query || query.trim() === '') {
    return [];
  }

  const keywords = extractKeywords(query);
  if (keywords.length === 0) return [];
  
  // Calcular puntuación de relevancia para cada producto
  const scoredProducts: ScoredProduct[] = products.map(product => ({
    ...product,
    relevanceScore: calculateRelevanceScore(product, keywords)
  }));
  
  // Filtrar productos con puntuación > 0 y ordenar por relevancia
  return scoredProducts
    .filter(product => product.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);
};

// Función para obtener productos similares o recomendados
export const getSimilarProducts = (query: string, limit: number = 4): Product[] => {
  // Si no hay consulta, devolver algunos productos populares
  if (!query || query.trim() === '') {
    return getPopularProducts(limit);
  }

  const keywords = extractKeywords(query);
  if (keywords.length === 0) return getPopularProducts(limit);
  
  // Intentar encontrar productos de categorías relacionadas
  const relatedCategories = getRelatedCategories(keywords);
  const relatedTags = getRelatedTags(keywords);
  
  // Buscar productos por categorías y etiquetas relacionadas
  const similarProducts = products.filter(product => {
    const productCategory = product.category.toLowerCase();
    const productTags = product.tags ? product.tags.map(tag => tag.toLowerCase()) : [];
    
    return relatedCategories.some(category => productCategory === category || productCategory.includes(category)) ||
           relatedTags.some(tag => productTags.includes(tag) || productTags.some(pTag => pTag.includes(tag)));
  });
  
  // Si encontramos productos similares, devolver los primeros 'limit'
  if (similarProducts.length > 0) {
    return similarProducts.slice(0, limit);
  }
  
  // Si no hay productos similares, devolver algunos productos populares
  return getPopularProducts(limit);
};

// Función para obtener productos populares (podría basarse en ventas, valoraciones, etc.)
const getPopularProducts = (limit: number): Product[] => {
  // Aquí podrías implementar lógica para obtener productos populares basados en ventas, etc.
  // Por ahora, simplemente devolvemos algunos productos de diferentes categorías
  
  const categories = ['Adobe', 'Microsoft', 'Autodesk', 'windows'];
  const popularProducts: Product[] = [];
  
  // Intentar obtener al menos un producto de cada categoría principal
  categories.forEach(category => {
    const categoryProducts = products.filter(p => 
      p.category.toLowerCase() === category.toLowerCase() || 
      (p.tags && p.tags.some(tag => tag.toLowerCase() === category.toLowerCase()))
    );
    
    if (categoryProducts.length > 0) {
      popularProducts.push(categoryProducts[0]);
    }
  });
  
  // Si no tenemos suficientes, añadir más productos
  if (popularProducts.length < limit) {
    const remainingProducts = products
      .filter(p => !popularProducts.some(pp => pp.id === p.id))
      .slice(0, limit - popularProducts.length);
    
    popularProducts.push(...remainingProducts);
  }
  
  return popularProducts.slice(0, limit);
};

// Función auxiliar para obtener categorías relacionadas basadas en palabras clave
const getRelatedCategories = (keywords: string[]): string[] => {
  // Mapeo de términos de búsqueda a categorías relacionadas
  const categoryMappings: Record<string, string[]> = {
    'window': ['windows', 'microsoft'],
    'windows': ['windows', 'microsoft'],
    'win': ['windows', 'microsoft'],
    'office': ['microsoft', 'office'],
    'word': ['microsoft', 'office'],
    'excel': ['microsoft', 'office'],
    'powerpoint': ['microsoft', 'office'],
    'outlook': ['microsoft', 'office'],
    'adobe': ['adobe', 'diseño'],
    'photoshop': ['adobe', 'diseño'],
    'illustrator': ['adobe', 'diseño'],
    'indesign': ['adobe', 'diseño'],
    'premiere': ['adobe', 'video'],
    'after': ['adobe', 'video'],
    'effects': ['adobe', 'video'],
    'lightroom': ['adobe', 'foto'],
    'acrobat': ['adobe', 'pdf'],
    'pdf': ['adobe', 'acrobat'],
    'autocad': ['autodesk', 'diseño'],
    'autodesk': ['autodesk', 'diseño'],
    'revit': ['autodesk', 'arquitectura'],
    'inventor': ['autodesk', 'ingenieria'],
    'civil': ['autodesk', 'ingenieria'],
    '3ds': ['autodesk', '3d'],
    'max': ['autodesk', '3d'],
    'diseño': ['adobe', 'autodesk'],
    'design': ['adobe', 'autodesk'],
    'antivirus': ['antivirus', 'seguridad'],
    'virus': ['antivirus', 'seguridad'],
    'seguridad': ['antivirus'],
    'security': ['antivirus'],
    'microsoft': ['windows', 'office', 'microsoft'],
    'mac': ['adobe', 'macos'],
    'macos': ['mac', 'apple'],
    'apple': ['mac', 'macos'],
    'licencia': ['windows', 'office', 'adobe', 'autodesk'],
    'license': ['windows', 'office', 'adobe', 'autodesk'],
    'software': ['windows', 'office', 'adobe', 'autodesk'],
    'programa': ['windows', 'office', 'adobe', 'autodesk']
  };
  
  // Conjunto para evitar duplicados
  const relatedCategories = new Set<string>();
  
  // Buscar coincidencias en el mapeo
  keywords.forEach(keyword => {
    for (const [key, categories] of Object.entries(categoryMappings)) {
      if (keyword.includes(key) || key.includes(keyword)) {
        categories.forEach(category => relatedCategories.add(category));
      }
    }
  });
  
  // Si no hay coincidencias, devolver categorías populares
  if (relatedCategories.size === 0) {
    return ['windows', 'office', 'adobe', 'microsoft'];
  }
  
  return Array.from(relatedCategories);
};

// Función auxiliar para obtener etiquetas relacionadas basadas en palabras clave
const getRelatedTags = (keywords: string[]): string[] => {
  // Mapeo de términos de búsqueda a etiquetas relacionadas
  const tagMappings: Record<string, string[]> = {
    'window': ['windows', 'microsoft', 'sistema-operativo'],
    'office': ['office', 'microsoft-office', 'ofimatica'],
    'word': ['office', 'microsoft-office', 'ofimatica'],
    'excel': ['office', 'microsoft-office', 'ofimatica'],
    'photoshop': ['adobe', 'photo', 'editing', 'diseño'],
    'illustrator': ['adobe', 'vector', 'diseño'],
    'premiere': ['adobe', 'video', 'editing'],
    'autocad': ['autodesk', 'cad', 'design'],
    'revit': ['autodesk', 'bim', 'arquitectura'],
    'antivirus': ['seguridad', 'security', 'protection'],
    'mac': ['macos', 'apple'],
    'video': ['premiere', 'after-effects', 'editing'],
    'foto': ['photoshop', 'lightroom', 'photo'],
    'diseño': ['design', 'adobe', 'autodesk'],
    'arquitectura': ['revit', 'autocad', 'autodesk'],
    'ingenieria': ['autocad', 'inventor', 'civil-3d']
  };
  
  // Conjunto para evitar duplicados
  const relatedTags = new Set<string>();
  
  // Buscar coincidencias en el mapeo
  keywords.forEach(keyword => {
    for (const [key, tags] of Object.entries(tagMappings)) {
      if (keyword.includes(key) || key.includes(keyword)) {
        tags.forEach(tag => relatedTags.add(tag));
      }
    }
  });
  
  return Array.from(relatedTags);
};