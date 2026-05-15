import './MoonStarsAnimation.css'

const items = [
  '🌙', '⭐', '✨', '🌕', '🌙', '⭐', '✨', '🌘',
  '⭐', '🌙', '✨', '🌕', '⭐', '🌙', '✨', '🌘',
  '🌙', '⭐', '✨', '🌕', '⭐', '🌙'
]

function MoonStarsAnimation() {
  return (
    <div className="sky-animation" aria-hidden="true">
      {items.map((item, index) => (
        <span
          key={index}
          className={`sky-item item-${index + 1}`}
        >
          {item}
        </span>
      ))}
    </div>
  )
}

export default MoonStarsAnimation