import './ToothMascot.css'

function ToothMascot() {
  return (
    <div className="tooth-container">
      <img
        src="/tooth.png"
        alt="Cute tooth mascot holding a toothbrush"
        className="tooth-image"
      />
      <span className="tooth-blink" aria-hidden="true" />
    </div>
  )
}

export default ToothMascot
