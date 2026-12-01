export default function ProductLogo({ product, dark = false, compact = false }) {
  if (!product.logo) return product.name;

  const { src, darkSrc, width, height } = product.logo;
  const className = ['product-logo', compact && 'product-logo-compact', dark && !darkSrc && 'product-logo-light-plate']
    .filter(Boolean)
    .join(' ');

  return (
    <img
      className={className}
      src={dark && darkSrc ? darkSrc : src}
      alt={product.name}
      width={width}
      height={height}
    />
  );
}
