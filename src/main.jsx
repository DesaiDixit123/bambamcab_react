import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { persistor, store } from './redux/store.js'
import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { PrimeReactProvider } from 'primereact/api';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import 'react-phone-input-2/lib/style.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ErrorBoundary>
      <Provider store={store}>
        <PersistGate persistor={persistor} loading={null}>
          <PrimeReactProvider value={{ autoZIndex: true, zIndex: { overlay: 1000 } }}>
            <App />
          </PrimeReactProvider>
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  </BrowserRouter>
)
