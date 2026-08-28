function FeatureCard({ data }) {
  return (
    <div className={`feature-card feature-card--${data.variant}`}>
      <div className="feature-card__icon">
        <span className="material-symbols-outlined">{data.icon}</span>
      </div>
      <div className="feature-card__body">
        <h3 className="feature-card__title">{data.title}</h3>
        <p className="feature-card__description">{data.description}</p>
      </div>
    </div>
  )
}

export default FeatureCard
