import { features } from "../database/mock"
import FeatureCard from "./FeatureCard"

function FeaturesGrid() {
  return (
    <div className="features-grid">
      {features.map((feature) => (
        <FeatureCard key={feature.id} data={feature} />
      ))}
    </div>
  )
}

export default FeaturesGrid
