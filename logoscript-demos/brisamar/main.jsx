import { createRoot } from 'react-dom/client'
import Brisamar from '../../miselania/Brisamar+Restaurante/App.tsx'
import '../../miselania/Brisamar+Restaurante/index.css'
import DemoLayout from '../src/DemoLayout.jsx'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró el contenedor de Brisamar.')

createRoot(root).render(
  <DemoLayout name="Brisamar">
    <Brisamar />
  </DemoLayout>,
)
