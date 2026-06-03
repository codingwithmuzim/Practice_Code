import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import QuotationForm from './QuotationForm.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
      <QuotationForm/>
  </StrictMode>,
)
