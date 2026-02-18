import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Khung from "./khung.jsx";
import Anh from "./anh.jsx";
function xuLy(nd){
        console.log("chao ban",nd);
    }
createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <App/>
    <Khung title="Khung đầu tiên" title2="Tiêu đề thứ hai" nhan={()=>xuLy("so 1")}>so 1</Khung>
    <Khung title="Khung thứ hai" title2="Tiêu đề thứ ba" nhan={()=>xuLy("so 2")}>so 2</Khung>
    <Khung title="Khung thứ ba" title2="Tiêu đề thứ tư" nhan={()=>xuLy("so 3")}>so 3</Khung>
    <Anh/>
  </StrictMode>,
)
