import Hero from "./Hero"
import FeaturesGrid from "./FeaturesGrid"
import NewsPanel from "./NewsPanel"

function Home() {
  return (
    <main className="home">
      <div className="home__main-column">
        <Hero />
        <FeaturesGrid />
      </div>
      <NewsPanel />
    </main>
  )
}

export default Home
