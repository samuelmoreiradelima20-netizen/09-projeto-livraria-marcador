
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import MainLayout from '../components/templates/MainLayout'
import Books from '../pages/Books'
import BookDetails from '../pages/BookDetails'
import Bag from '../pages/Bag'
import NotFound from '../pages/NotFound'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/livros" replace />} />

          <Route path="/livros" element={<Books />} />

          <Route path="/livros/:id" element={<BookDetails />} />

          <Route path="/sacola" element={<Bag />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
