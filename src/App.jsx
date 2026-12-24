import './styles/background.css'
import './styles/general.css'
import './styles/header.css'
import './styles/carousel.css'
import './styles/gallery.css'
import './styles/footer.css'
import './styles/map.css'
import './styles/responsive.css'
import NamelisPage from './NamelisPage'
import SodybaPage from './SodybaPage'

function App() {
  return window.location.pathname.replace(/\/$/, '') === '/namelis'
    ? <NamelisPage />
    : <SodybaPage />
}

export default App
