import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"
import Home from "./components/Home"

function App() {
  return (
    <>
      <Sidebar />
      <div className="app-content">
        <Topbar />
        <Home />
      </div>
    </>
  )
}

export default App
