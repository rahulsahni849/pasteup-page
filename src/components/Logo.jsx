/** Real macOS app icon (blue clipboard badge). */
export default function Logo({ id: _id, size }) {
  const style = size ? { width: size, height: size } : undefined

  return (
    <img
      className="logo-mark"
      src={`${import.meta.env.BASE_URL}assets/AppIcon-180.png`}
      width={size || 30}
      height={size || 30}
      alt=""
      style={style}
      decoding="async"
    />
  )
}
