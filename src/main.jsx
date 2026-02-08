import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/css/setting.css'
import App from './components/App/App'
import Mahsolat from './components/Mahsolat/Mahsolat'
import WebLog from './components/Weblog/Weblog'
import "../font-awesome-4.7.0/css/font-awesome.min.css"
try {
  createRoot(document.getElementById('root')).render(
  <StrictMode>
<App/>
  </StrictMode>,
)
} catch (error) {
  console.log(error.message)
}
try {
  createRoot(document.getElementById('root2')).render(
  <StrictMode>
<Mahsolat/>
  </StrictMode>,
)
} catch (error) {
  console.log(error.message)
}
try {
  createRoot(document.getElementById("root3")).render(
    <StrictMode>
      <WebLog/>
    </StrictMode>
  )
} catch (error) {
  console.log(error.message);
}