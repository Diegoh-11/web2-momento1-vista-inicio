import { news } from "../database/mock"
import NewsItem from "./NewsItem"

function NewsPanel() {
  return (
    <aside className="news-panel">
      <div className="news-panel__header">
        <h2>Últimas Noticias</h2>
        <button className="news-panel__more" type="button" aria-label="Más opciones">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>

      <div className="news-panel__list">
        {news.map((item) => (
          <NewsItem key={item.id} data={item} />
        ))}
      </div>

      <div className="news-panel__footer">
        <button className="news-panel__view-all" type="button">
          Ver Todo
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </aside>
  )
}

export default NewsPanel
