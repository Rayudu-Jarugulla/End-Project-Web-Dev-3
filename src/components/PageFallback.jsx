import './PageFallback.css'

function PageFallback() {
  return (
    <div className="page-fallback" role="status" aria-live="polite">
      <div className="page-fallback-spinner" aria-hidden="true" />
      <span className="page-fallback-text">Loading</span>
    </div>
  )
}

export default PageFallback
