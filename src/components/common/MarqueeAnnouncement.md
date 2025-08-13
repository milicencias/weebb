# MarqueeAnnouncement

Un componente de marquesina avanzado para mostrar anuncios, promociones o información importante en la parte superior de la página, con múltiples tipos de animación y opciones de personalización.

## Características

- Múltiples tipos de animación: desplazamiento horizontal, fundido o deslizamiento vertical
- Fondo con gradiente animado
- Pausa al pasar el cursor (opcional)
- Resaltado de mensajes alternos
- Iconos opcionales junto a los mensajes
- Personalización completa de colores, velocidad y comportamiento
- Soporte para preferencias de reducción de movimiento
- Integración con el sistema de temas
- Accesibilidad mejorada
- Efectos de transición suaves

## Props

| Prop | Tipo | Predeterminado | Descripción |
|------|------|---------------|-------------|
| `messages` | `string[]` | *Requerido* | Array de mensajes a mostrar en la marquesina |
| `speed` | `number` | `15` | Velocidad de animación en segundos |
| `backgroundColor` | `string` | *Basado en tema* | Clases de Tailwind para el gradiente de fondo |
| `textColor` | `string` | `'white'` | Color del texto |
| `pauseOnHover` | `boolean` | `true` | Si la animación debe pausarse al pasar el cursor |
| `animationType` | `'scroll' \| 'fade' \| 'slide'` | `'scroll'` | Tipo de animación a utilizar |
| `highlightColor` | `string` | `undefined` | Color para resaltar mensajes alternos |
| `showIcons` | `boolean` | `false` | Mostrar iconos junto a los mensajes |
| `transitionEffect` | `boolean` | `true` | Aplicar efectos de transición suaves |

## Tipos de Animación

### Desplazamiento Horizontal (scroll)
La animación clásica de marquesina donde el texto se desplaza horizontalmente de derecha a izquierda.

### Fundido (fade)
Los mensajes aparecen y desaparecen con un efecto de fundido, mostrando un mensaje a la vez.

### Deslizamiento Vertical (slide)
Los mensajes se deslizan verticalmente, entrando desde abajo y saliendo por arriba.

## Ejemplos de uso

### Uso básico

```tsx
import MarqueeAnnouncement from '../common/MarqueeAnnouncement';

const Header: React.FC = () => {
  const promoMessages = [
    "Licencias 100% originales y verificadas",
    "Soporte técnico incluido en todas tus compras",
    "Entrega inmediata de tu licencia original tras la compra",
    "Más de 50.000 clientes satisfechos con nuestras apps a precios increibles"
  ];

  return (
    <header>
      <MarqueeAnnouncement messages={promoMessages} />
      {/* Resto del contenido del header */}
    </header>
  );
};
```

### Personalización avanzada

```tsx
<MarqueeAnnouncement 
  messages={offerMessages}
  speed={20}
  backgroundColor="from-green-600 via-green-700 to-green-600"
  textColor="white"
  pauseOnHover={true}
  animationType="fade"
  highlightColor="text-yellow-300"
  showIcons={true}
  transitionEffect={true}
/>
```

## Accesibilidad

- El componente incluye atributos ARIA apropiados
- Respeta la preferencia del usuario de reducir el movimiento
- El texto es legible con suficiente contraste
- Las animaciones se desactivan automáticamente para usuarios que prefieren reducir el movimiento

## Notas de implementación

- Para la animación de desplazamiento, el componente duplica los mensajes internamente para crear un efecto continuo
- Se integra con el contexto de tema para adaptar los colores según el modo claro/oscuro
- Los iconos se seleccionan automáticamente según la posición del mensaje
- El componente detecta automáticamente las preferencias de reducción de movimiento del usuario
- Para dispositivos móviles, se recomienda usar la animación de tipo 'fade' o 'slide' para mejor rendimiento