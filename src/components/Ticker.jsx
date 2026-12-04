const MESSAGE = '170 PLN Weekly Partnership Fee • Instant Payouts'

export default function Ticker() {
  const items = [MESSAGE, MESSAGE, MESSAGE, MESSAGE]

  return (
    <div className="ticker" role="status" aria-label={MESSAGE}>
      <div className="ticker-track">
        {items.map((text, index) => (
          <span className="ticker-item" key={index}>
            <span className="ticker-dot" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
