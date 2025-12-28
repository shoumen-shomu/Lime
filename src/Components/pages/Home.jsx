import App from "../layouts/App"
import Banner from "../layouts/Banner"
import Discover from "../layouts/Discover"
import Locations from "../layouts/Locations"
import Map from "../layouts/Map"
import News from "../layouts/News"
import Principle from "../layouts/Principle"


const Home = () => {
  return (
    <div>
        <Banner/>
        <Discover/>
        <App/>
        <Locations/>
        <Principle/>
        <News/>
        <Map/>
    </div>
  )
}

export default Home