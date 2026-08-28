function NewsItem({ data }) {
  return (
    <a className="news-item" href="#">
      <div className="news-item__header">
        <span className={`news-item__tag news-item__tag--${data.variant}`}>{data.tag}</span>
        <span className="news-item__time">{data.time}</span>
      </div>
      <h4 className="news-item__title">{data.title}</h4>
      <p className="news-item__description">{data.description}</p>
    </a>
  )
}

export default NewsItem
