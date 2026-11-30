import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ContextShare from './contextAPI/contextShare.jsx'
import RouteGuard from './contextAPI/RouteGuard.jsx'
import { useContext } from 'react'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="193679157102-soseuirj6hn8tr1kakbqchc4q1u0acvt.apps.googleusercontent.com" >
        <ContextShare>
          <RouteGuard>
          <App />
          </RouteGuard>
        </ContextShare>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
