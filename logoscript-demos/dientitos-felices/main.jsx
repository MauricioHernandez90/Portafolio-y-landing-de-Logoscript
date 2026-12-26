import { createRoot } from 'react-dom/client'
import DientitosFelices from '../../miselania/Dientitos+Felices+Consultorio/App.tsx'
import '../../miselania/Dientitos+Felices+Consultorio/index.css'
import DemoLayout from '../src/DemoLayout.jsx'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró el contenedor de Dientitos Felices.')

createRoot(root).render(
  <DemoLayout name="Dientitos Felices">
    <DientitosFelices />
  </DemoLayout>,
)
