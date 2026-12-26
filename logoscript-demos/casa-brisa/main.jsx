import { createRoot } from 'react-dom/client'
import CasaBrisa from '../../miselania/Beach+Resort/App.tsx'
import '../../miselania/Beach+Resort/index.css'
import DemoLayout from '../src/DemoLayout.jsx'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró el contenedor de Casa Brisa Azul.')

createRoot(root).render(
  <DemoLayout name="Casa Brisa Azul">
    <CasaBrisa />
  </DemoLayout>,
)
