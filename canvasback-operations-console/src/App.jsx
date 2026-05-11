import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import ProductionBoard from './pages/ProductionBoard'
import Shipping from './pages/Shipping'
import Team from './pages/Team'
import Contractors from './pages/Contractors'
import ProductionFloor from './pages/ProductionFloor'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="production-board" element={<ProductionBoard />} />
          <Route path="shipping" element={<Shipping />} />
          <Route path="team" element={<Team />} />
          <Route path="contractors" element={<Contractors />} />
          <Route path="production-floor" element={<ProductionFloor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
