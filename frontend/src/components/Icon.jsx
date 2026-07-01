export default function Icon({ icon, size = 16, color, className = "", style = {} }) {
  return (
    <iconify-icon
      icon={icon}
      className={className}
      style={{ fontSize: size, color, ...style }}
    />
  );
}
