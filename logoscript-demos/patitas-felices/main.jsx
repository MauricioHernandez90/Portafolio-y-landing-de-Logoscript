import { createRoot } from 'react-dom/client'
import PatitasFelices from '../../miselania/Patitas+Felices+Veterinaria/App.tsx'
import '../../miselania/Patitas+Felices+Veterinaria/index.css'
import DemoLayout from '../src/DemoLayout.jsx'

const root = document.getElementById('root')
if (!root) throw new Error('No se encontró el contenedor de Patitas Felices.')

createRoot(root).render(
  <DemoLayout name="Patitas Felices">
    <PatitasFelices />
  </DemoLayout>,
)
