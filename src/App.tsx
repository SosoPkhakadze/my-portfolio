import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './components/theme-provider'
import Index from './pages/Index'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="soso-portfolio-night-theme">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
