import './ToothMascot.css'

function ToothMascot() {
  return (
    <div className="tooth-wrapper">
      <img
        src="/tooth.png"
        alt="Cute Tooth"
        className="tooth-image"
      />
      <div className="wink-eye" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}

export default ToothMascot
