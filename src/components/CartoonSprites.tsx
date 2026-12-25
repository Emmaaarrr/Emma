import type { CropId, CustomerSpecies, DishId } from '../gameTypes';

export function CropIcon({ cropId, className = 'w-10 h-10' }: { cropId: CropId; className?: string }) {
  switch (cropId) {
    case 'carrot':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 22 C28 10, 20 8, 19 14 C18 18, 26 20, 30 23 Z" fill="#5BB86F" />
          <path d="M32 22 C31 7, 37 6, 36 14 C35 19, 33 21, 32 22 Z" fill="#46A05A" />
          <path d="M33 22 C39 10, 46 11, 44 17 C42 20, 36 22, 33 22 Z" fill="#6BCB7E" />
          <path d="M21 26 C21 20, 43 20, 43 26 L35 55 C34 58, 30 58, 29 55 Z" fill="#F48A3B" stroke="#C5621E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 33 H32 M31 41 H37 M28 48 H33" stroke="#D96E24" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="28" cy="30" r="1.8" fill="#3D3026" />
          <circle cx="36" cy="30" r="1.8" fill="#3D3026" />
          <path d="M30.5 34 Q32 36 33.5 34" stroke="#3D3026" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="25.5" cy="32.5" r="2" fill="#F8A8A8" opacity="0.7" />
          <circle cx="38.5" cy="32.5" r="2" fill="#F8A8A8" opacity="0.7" />
        </svg>
      );
    case 'lettuce':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M18 46 C10 42, 10 27, 20 24 C20 13, 44 13, 44 24 C54 27, 54 42, 46 46 C42 54, 22 54, 18 46 Z" fill="#68C87A" stroke="#3C8E4E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M22 44 C17 38, 19 28, 27 26 C28 19, 39 20, 39 27 C47 30, 46 41, 41 44 C36 49, 27 49, 22 44 Z" fill="#90DF99" />
          <path d="M32 49 V33 M32 40 L26 35 M32 40 L38 35" stroke="#4BA65E" strokeWidth="2" strokeLinecap="round" />
          <circle cx="27.5" cy="35" r="1.9" fill="#3D3026" />
          <circle cx="36.5" cy="35" r="1.9" fill="#3D3026" />
          <path d="M30 39 Q32 41 34 39" stroke="#3D3026" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'tomato':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="37" rx="20" ry="17" fill="#F26072" stroke="#B93246" strokeWidth="2.5" />
          <ellipse cx="25" cy="29" rx="5.5" ry="3" fill="#FF98A4" opacity="0.7" transform="rotate(-24 25 29)" />
          <path d="M32 22 L24 15 L28 21 L18 22 L27 25 L32 28 L37 25 L46 22 L36 21 L40 15 Z" fill="#4BA85E" stroke="#327D42" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M32 21 C32 14, 34 11, 36 11" stroke="#327D42" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <circle cx="26" cy="38" r="2" fill="#3D3026" />
          <circle cx="38" cy="38" r="2" fill="#3D3026" />
          <path d="M29.5 42.5 Q32 45 34.5 42.5" stroke="#3D3026" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <circle cx="22.5" cy="41.5" r="2.5" fill="#FF9DAE" opacity="0.8" />
          <circle cx="41.5" cy="41.5" r="2.5" fill="#FF9DAE" opacity="0.8" />
        </svg>
      );
    case 'corn':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="29" rx="11" ry="19" fill="#F9CE4A" stroke="#BA8814" strokeWidth="2.5" />
          <path d="M24 21 H40 M23 28 H41 M24 35 H40 M28 14 V44 M36 14 V44" stroke="#DBA422" strokeWidth="1.6" />
          <path d="M28 54 C14 52, 11 36, 17 29 C21 36, 26 42, 31 54 Z" fill="#63BE70" stroke="#3A8A48" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M36 54 C50 52, 53 36, 47 29 C43 36, 38 42, 33 54 Z" fill="#51AE60" stroke="#3A8A48" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="28" cy="29" r="1.8" fill="#3D3026" />
          <circle cx="36" cy="29" r="1.8" fill="#3D3026" />
          <path d="M30 33 Q32 35 34 33" stroke="#3D3026" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 54 C18 46, 14 31, 20 23 C25 18, 39 18, 44 23 C50 31, 46 46, 32 54 Z" fill="#F25C86" stroke="#BA2D56" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 21 L22 16 L26 23 L17 25 L26 27 L32 24 L38 27 L47 25 L38 23 L42 16 Z" fill="#58BA6E" stroke="#348247" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="24" cy="39" r="1.3" fill="#FFE680" />
          <circle cx="40" cy="39" r="1.3" fill="#FFE680" />
          <circle cx="32" cy="46" r="1.3" fill="#FFE680" />
          <circle cx="27.5" cy="33" r="1.9" fill="#3D3026" />
          <circle cx="36.5" cy="33" r="1.9" fill="#3D3026" />
          <path d="M30 37 Q32 39 34 37" stroke="#3D3026" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'pumpkin':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 20 C32 13, 35 10, 39 11" stroke="#6B5133" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M33 20 C41 14, 46 16, 44 22 C40 23, 36 22, 33 20 Z" fill="#5CB66C" />
          <ellipse cx="22" cy="38" rx="11" ry="15" fill="#EE8D32" stroke="#B65B14" strokeWidth="2.4" />
          <ellipse cx="42" cy="38" rx="11" ry="15" fill="#EE8D32" stroke="#B65B14" strokeWidth="2.4" />
          <ellipse cx="32" cy="38" rx="12" ry="16" fill="#F9A346" stroke="#B65B14" strokeWidth="2.4" />
          <circle cx="27.5" cy="37" r="2" fill="#3D3026" />
          <circle cx="36.5" cy="37" r="2" fill="#3D3026" />
          <path d="M29.5 41.5 Q32 44 34.5 41.5" stroke="#3D3026" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
}

export function PlantStageSprite({
  cropId,
  progress,
  ready,
}: {
  cropId: CropId;
  progress: number;
  ready: boolean;
}) {
  if (ready) {
    return (
      <div className="relative flex items-center justify-center animate-bob">
        <CropIcon cropId={cropId} className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-sm" />
      </div>
    );
  }
  if (progress < 0.32) {
    // Stage 1: Cute seeds tucked in soil
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <ellipse cx="24" cy="40" rx="5" ry="3.5" fill="#E9CFA6" stroke="#A67E4F" strokeWidth="2" />
        <ellipse cx="38" cy="42" rx="4.5" ry="3.2" fill="#E9CFA6" stroke="#A67E4F" strokeWidth="2" />
        <ellipse cx="31" cy="36" rx="4" ry="2.8" fill="#F2DEB8" stroke="#A67E4F" strokeWidth="1.8" />
      </svg>
    );
  }
  if (progress < 0.68) {
    // Stage 2: Fresh tiny sprout
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <path d="M32 48 V28" stroke="#4BA65E" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 32 C22 28, 17 20, 22 15 C28 15, 32 23, 32 32 Z" fill="#7CD88B" stroke="#3E8F50" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 32 C42 28, 47 20, 42 15 C36 15, 32 23, 32 32 Z" fill="#63C776" stroke="#3E8F50" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    );
  }
  // Stage 3: Budding almost-ready plant
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      <path d="M32 50 V22" stroke="#3F9B55" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M32 38 C19 36, 14 27, 19 22 C26 21, 31 30, 32 38 Z" fill="#72D182" stroke="#3A884A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 38 C45 36, 50 27, 45 22 C38 21, 33 30, 32 38 Z" fill="#5FC372" stroke="#3A884A" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="32" cy="18" r="6" fill="#FFE680" stroke="#D1A126" strokeWidth="2" />
      <circle cx="32" cy="18" r="2.2" fill="#FFF8D2" />
    </svg>
  );
}

export function DishIcon({ dishId, className = 'w-12 h-12' }: { dishId: DishId; className?: string }) {
  switch (dishId) {
    case 'vegSalad':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="24" cy="27" r="10" fill="#77D488" stroke="#3E924F" strokeWidth="2" />
          <circle cx="39" cy="26" r="10" fill="#63C275" stroke="#3E924F" strokeWidth="2" />
          <circle cx="32" cy="23" r="6" fill="#F26072" stroke="#BA3447" strokeWidth="1.8" />
          <ellipse cx="22" cy="30" rx="5" ry="3.5" fill="#F79440" stroke="#C5621E" strokeWidth="1.6" />
          <ellipse cx="42" cy="30" rx="5" ry="3.5" fill="#F79440" stroke="#C5621E" strokeWidth="1.6" />
          <path d="M12 32 H52 C51 48, 43 52, 32 52 C21 52, 13 48, 12 32 Z" fill="#FFF8E8" stroke="#C9B396" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 39 H46" stroke="#E8668C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'vegSoup':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M24 14 Q21 10 24 6 M32 15 Q29 11 32 7 M40 14 Q37 10 40 6" stroke="#C9B8A3" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M10 30 H54 C53 47, 44 53, 32 53 C20 53, 11 47, 10 30 Z" fill="#FDE6A8" stroke="#C79E50" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="32" cy="30" rx="20" ry="7" fill="#F08A4B" stroke="#C5621E" strokeWidth="2" />
          <circle cx="24" cy="29" r="3" fill="#FDE6A8" />
          <circle cx="35" cy="31" r="2.8" fill="#68C87A" />
          <circle cx="42" cy="29" r="2.4" fill="#F26072" />
        </svg>
      );
    case 'friedRice':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M15 35 C16 18, 48 18, 49 35 Z" fill="#FFF5C4" stroke="#CEAE56" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="26" cy="28" r="2.8" fill="#F48A3B" />
          <circle cx="38" cy="27" r="2.6" fill="#68C87A" />
          <circle cx="32" cy="23" r="2.4" fill="#F7C93E" />
          <circle cx="34" cy="31" r="2.2" fill="#F26072" />
          <ellipse cx="32" cy="40" rx="24" ry="8" fill="#FFFFFF" stroke="#C9B8A3" strokeWidth="2.5" />
          <ellipse cx="32" cy="40" rx="18" ry="4.5" fill="none" stroke="#E8DEC8" strokeWidth="1.5" />
        </svg>
      );
    case 'cornPasta':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="39" rx="24" ry="10" fill="#FFFFFF" stroke="#C9B8A3" strokeWidth="2.5" />
          <path d="M18 35 C20 22, 44 22, 46 35 C42 41, 22 41, 18 35 Z" fill="#F7D560" stroke="#C6971D" strokeWidth="2.2" />
          <circle cx="32" cy="29" r="6" fill="#EF5D6D" stroke="#BA3244" strokeWidth="1.8" />
          <circle cx="24" cy="33" r="2.6" fill="#FBE156" stroke="#C6971D" strokeWidth="1.2" />
          <circle cx="40" cy="32" r="2.6" fill="#FBE156" stroke="#C6971D" strokeWidth="1.2" />
          <path d="M32 23 C36 18, 41 20, 38 24 Z" fill="#5CB66C" />
        </svg>
      );
    case 'berrySalad':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="24" cy="27" r="9.5" fill="#7EDB8F" stroke="#3D914E" strokeWidth="2" />
          <circle cx="40" cy="27" r="9.5" fill="#63C877" stroke="#3D914E" strokeWidth="2" />
          <path d="M32 32 C24 27, 23 20, 27 17 C30 15, 34 15, 37 17 C41 20, 40 27, 32 32 Z" fill="#F25C86" stroke="#B72D56" strokeWidth="1.8" />
          <circle cx="21" cy="28" r="4" fill="#F25C86" stroke="#B72D56" strokeWidth="1.5" />
          <circle cx="43" cy="28" r="4" fill="#F25C86" stroke="#B72D56" strokeWidth="1.5" />
          <path d="M12 32 H52 C51 48, 43 52, 32 52 C21 52, 13 48, 12 32 Z" fill="#FDEBF0" stroke="#D98EA5" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'pumpkinSoup':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M25 14 Q22 10 25 6 M39 14 Q36 10 39 6" stroke="#C9B8A3" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M10 30 H54 C53 47, 44 53, 32 53 C20 53, 11 47, 10 30 Z" fill="#F7E8D2" stroke="#C49A6E" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="32" cy="30" rx="20" ry="7.5" fill="#F49D3A" stroke="#BA6214" strokeWidth="2" />
          <path d="M23 30 Q32 26 41 30 Q32 34 23 30" fill="#FFF7DF" opacity="0.85" />
          <path d="M32 26 L36 22 L39 25 Z" fill="#5CB66C" />
        </svg>
      );
    case 'farmFeast':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="40" rx="26" ry="12" fill="#FFF3C7" stroke="#C99A2E" strokeWidth="2.6" />
          <circle cx="22" cy="34" r="7.5" fill="#F49D3A" stroke="#BA6214" strokeWidth="2" />
          <circle cx="38" cy="34" r="7.5" fill="#F25C86" stroke="#B72D56" strokeWidth="2" />
          <circle cx="30" cy="26" r="7.5" fill="#68C87A" stroke="#3B8E4D" strokeWidth="2" />
          <path d="M30 16 L32 10 L34 16 L40 16 L35 19 L37 24 L32 21 L27 24 L29 19 L24 16 Z" fill="#F6C445" stroke="#B88612" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function CustomerAvatar({ species, className = 'w-12 h-12' }: { species: CustomerSpecies; className?: string }) {
  switch (species) {
    case 'bunny':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="22" cy="18" rx="6" ry="14" fill="#FFF7F8" stroke="#D1A6B0" strokeWidth="2.4" transform="rotate(-10 22 18)" />
          <ellipse cx="22" cy="19" rx="3" ry="9" fill="#F8BBD0" transform="rotate(-10 22 19)" />
          <ellipse cx="42" cy="18" rx="6" ry="14" fill="#FFF7F8" stroke="#D1A6B0" strokeWidth="2.4" transform="rotate(10 42 18)" />
          <ellipse cx="42" cy="19" rx="3" ry="9" fill="#F8BBD0" transform="rotate(10 42 19)" />
          <circle cx="32" cy="38" r="18" fill="#FFF7F8" stroke="#D1A6B0" strokeWidth="2.4" />
          <circle cx="25" cy="37" r="2.2" fill="#3D3026" />
          <circle cx="39" cy="37" r="2.2" fill="#3D3026" />
          <circle cx="20" cy="41" r="3" fill="#F9B5C4" opacity="0.8" />
          <circle cx="44" cy="41" r="3" fill="#F9B5C4" opacity="0.8" />
          <path d="M30 41 L32 43 L34 41" stroke="#3D3026" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'bear':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="17" cy="22" r="7" fill="#C99872" stroke="#8A5E3C" strokeWidth="2.4" />
          <circle cx="47" cy="22" r="7" fill="#C99872" stroke="#8A5E3C" strokeWidth="2.4" />
          <circle cx="32" cy="36" r="19" fill="#D5A680" stroke="#8A5E3C" strokeWidth="2.4" />
          <ellipse cx="32" cy="42" rx="8" ry="6" fill="#F6E5D4" />
          <circle cx="25" cy="33" r="2.2" fill="#3D3026" />
          <circle cx="39" cy="33" r="2.2" fill="#3D3026" />
          <ellipse cx="32" cy="40" rx="2.6" ry="1.8" fill="#3D3026" />
        </svg>
      );
    case 'cat':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 32 L14 12 L28 22 Z" fill="#FDE6C4" stroke="#C59862" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M48 32 L50 12 L36 22 Z" fill="#FDE6C4" stroke="#C59862" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="38" r="18" fill="#FFF0D8" stroke="#C59862" strokeWidth="2.4" />
          <circle cx="25" cy="37" r="2.2" fill="#3D3026" />
          <circle cx="39" cy="37" r="2.2" fill="#3D3026" />
          <path d="M29 42 Q32 45 35 42" stroke="#3D3026" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <path d="M14 40 H20 M14 44 H20 M44 40 H50 M44 44 H50" stroke="#C59862" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'shiba':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M15 29 L12 13 L26 20 Z" fill="#E8A95D" stroke="#A66B2B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M49 29 L52 13 L38 20 Z" fill="#E8A95D" stroke="#A66B2B" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="38" r="18" fill="#E8A95D" stroke="#A66B2B" strokeWidth="2.4" />
          <ellipse cx="32" cy="43" rx="13" ry="11" fill="#FFF8EE" />
          <circle cx="25" cy="34" r="2.2" fill="#3D3026" />
          <circle cx="39" cy="34" r="2.2" fill="#3D3026" />
          <ellipse cx="32" cy="41" rx="2.6" ry="1.8" fill="#3D3026" />
          <ellipse cx="24" cy="29" rx="2.2" ry="1.2" fill="#FFF8EE" />
          <ellipse cx="40" cy="29" rx="2.2" ry="1.2" fill="#FFF8EE" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="21" cy="22" r="8" fill="#8CD995" stroke="#459450" strokeWidth="2.4" />
          <circle cx="43" cy="22" r="8" fill="#8CD995" stroke="#459450" strokeWidth="2.4" />
          <ellipse cx="32" cy="38" rx="20" ry="16" fill="#8CD995" stroke="#459450" strokeWidth="2.4" />
          <circle cx="21" cy="22" r="2.6" fill="#3D3026" />
          <circle cx="43" cy="22" r="2.6" fill="#3D3026" />
          <circle cx="20" cy="40" r="3.2" fill="#F8A8B8" opacity="0.75" />
          <circle cx="44" cy="40" r="3.2" fill="#F8A8B8" opacity="0.75" />
          <path d="M26 40 Q32 45 38 40" stroke="#3D3026" strokeWidth="1.9" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'duck':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="35" r="19" fill="#FFF3B0" stroke="#D1AA32" strokeWidth="2.4" />
          <path d="M30 16 C31 10, 36 10, 35 16" stroke="#D1AA32" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="25" cy="32" r="2.2" fill="#3D3026" />
          <circle cx="39" cy="32" r="2.2" fill="#3D3026" />
          <ellipse cx="32" cy="40" rx="7" ry="4" fill="#F69B3A" stroke="#C56D18" strokeWidth="2" />
          <circle cx="20" cy="38" r="2.8" fill="#F9A8B8" opacity="0.75" />
          <circle cx="44" cy="38" r="2.8" fill="#F9A8B8" opacity="0.75" />
        </svg>
      );
  }
}

export function CoinBadgeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#F6C445" stroke="#BA8510" strokeWidth="2.4" />
      <circle cx="16" cy="16" r="8.5" fill="#FFE07D" />
      <path d="M16 11 V21 M13.5 13.5 H17.5 C19 13.5 19 16 17.5 16 H14.5 C13 16 13 18.5 14.5 18.5 H18.5" stroke="#B57B09" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
