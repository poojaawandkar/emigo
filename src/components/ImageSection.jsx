function ImageSection({ image, alt, title, subtitle, content, reverse = false }) {
  return (
    <section className={`image-section ${reverse ? 'reverse' : ''}`}>
      <div className="container">
        <div className="image-section-grid">
          <div className="image-section-content">
            <div className="section-label">{title}</div>
            <h2>{subtitle}</h2>
            <p>{content}</p>
          </div>
          <div className="image-section-image">
            <img src={image} alt={alt} loading="lazy" />
            <div className="image-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImageSection