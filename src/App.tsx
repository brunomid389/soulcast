import './App.css'
import Banner2, { overlay2 } from './components/banner2'
import Footer from './components/footer'
import Row from './components/row'
import header from './components/header'
import container1 from './components/container1'
import banner1 from './components/banner1'
import { overlay } from './components/banner1'
function App() {
  return (
    <>
      {header()}
      <div className='banner-container'>
      {banner1()}
      {overlay()}
      </div>
      {container1()}
      <div className='banner-container'>
      {Banner2()}
      {overlay2()}
      </div>
      {Row()}
      {Footer()}
    </>
  )
}

export default App
