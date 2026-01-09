import Header from './componets/header'
import Content from './componets/content'
import Footer from './componets/footer'
import imagecont from"./assets/2K7A5810.JPG"
import imagecont2 from"./assets/2K7A5810.JPG"
import imagecont3 from"./assets/2K7A5810.JPG"
import './App.css'

function App() {
  const title="welcome to react js";
  const itmes =["home","about","services"]
  const img=[imagecont,imagecont2,imagecont3];
  return (
    <>
      <Header items={itmes}/>
      <Content Title={title} images={img} />
      <Footer/>
    </>
  )
}

export default App
