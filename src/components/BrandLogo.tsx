export default function BrandLogo({ className = "h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 60" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Shield Shape */}
      <path d="M 10 15 L 40 15 L 40 40 C 40 50, 25 55, 25 55 C 25 55, 10 50, 10 40 Z" fill="#1a1a1a" />
      {/* Yellow Vertical Line */}
      <rect x="23" y="18" width="4" height="25" fill="#FFB800" />
      {/* Crown */}
      <path d="M 12 12 L 15 4 L 21 8 L 25 2 L 29 8 L 35 4 L 38 12 Z" fill="#FFB800" />
      
      {/* Text: CARLOS */}
      <text x="50" y="32" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="24" fill="#1a1a1a" letterSpacing="1">CARLOS</text>
      {/* Text: TECH */}
      <text x="50" y="50" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="16" fill="#FFB800" letterSpacing="4">TECH</text>
    </svg>
  );
}
