import './ToothMascot.css'

function ToothMascot() {
  return (
    <div className="tooth-wrapper">
      <img
        src="/tooth-optimized.png"
        alt="Cute Tooth"
        className="tooth-image"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="wink-eye" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}

export default ToothMascot
