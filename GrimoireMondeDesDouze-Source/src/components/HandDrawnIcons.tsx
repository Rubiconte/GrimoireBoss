import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const AnkamaItemIcon: React.FC<{
  src: string;
  alt: string;
  size: number;
  className?: string;
}> = ({ src, alt, size, className }) => (
  <img
    src={src}
    alt={alt}
    width={size}
    height={size}
    className={`ankama-ink-icon ${className ?? ''}`}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
    }}
  />
);

/** Official Ankama Dofus Émeraude icon */
export const InkDofusIcon: React.FC<IconProps> = ({ size = 28, className }) => (
  <AnkamaItemIcon
    src="./img/db/item-23002.webp"
    alt="Dofus"
    size={size}
    className={className}
  />
);

/** Official Ankama Couronne icon (Figures & Légendes) */
export const InkQuillIcon: React.FC<IconProps> = ({ size = 28, className }) => (
  <AnkamaItemIcon
    src="./img/db/item-16094.webp"
    alt="Figures & Légendes"
    size={size}
    className={className}
  />
);

/** Official Ankama Trousseau de clefs icon (Gardiens des Donjons) */
export const InkHornedSkullIcon: React.FC<IconProps> = ({
  size = 28,
  className,
}) => (
  <AnkamaItemIcon
    src="./img/db/item-24774.webp"
    alt="Donjons"
    size={size}
    className={className}
  />
);

/** Féca class emblem (Panthéon & Factions) */
export const InkPantheonIcon: React.FC<IconProps> = ({ size = 28, className }) => (
  <AnkamaItemIcon
    src="./img/db/icon-pantheon.webp"
    alt="Panthéon"
    size={size}
    className={className}
  />
);

/** Official Ankama Sablier icon (Chronologie) */
export const InkHourglassIcon: React.FC<IconProps> = ({
  size = 28,
  className,
}) => (
  <AnkamaItemIcon
    src="./img/db/item-15913.webp"
    alt="Chronologie"
    size={size}
    className={className}
  />
);

/** Astrub library icon (Bibliothèque d'Amakna) */
export const InkOpenBookIcon: React.FC<IconProps> = ({
  size = 28,
  className,
}) => (
  <AnkamaItemIcon
    src="./img/db/astrub-library.webp"
    alt="Bibliothèque"
    size={size}
    className={className}
  />
);

/** Official Ankama Livre Ouvert icon (Sommaire / Table des Matières) */
export const InkCompassIcon: React.FC<IconProps> = ({
  size = 28,
  className,
}) => (
  <AnkamaItemIcon
    src="./img/db/item-25019.webp"
    alt="Sommaire"
    size={size}
    className={className}
  />
);

/** Official Ankama Lettre Cachetée icon (Chapitre masqué / scellé) */
export const InkWaxSealIcon: React.FC<IconProps> = ({
  size = 24,
  className,
}) => (
  <AnkamaItemIcon
    src="./img/db/item-24065.webp"
    alt="Chapitre scellé"
    size={size}
    className={className}
  />
);
