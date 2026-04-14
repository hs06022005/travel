import Content from './component/Content'
import Heading from './component/Heading'
import Data from './component/Data'

function App() {

  return (
    <>
    <Heading />
    <Content Data={Data()}/>
    </>
  )
}

export default App
