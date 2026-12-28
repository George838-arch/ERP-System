import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';import {ERPProvider} from './store';import Layout from './components/Layout'
import Login from './pages/Login';import Dashboard from './pages/Dashboard';import Inventory from './pages/Inventory'
import {SalesList,NewOrder,OrderDetail} from './pages/Sales';import {Customers,CustomerDetail} from './pages/Customers'
import Purchasing from './pages/Purchasing';import Finance from './pages/Finance';import HR from './pages/HR';import Reports from './pages/Reports';import Settings from './pages/Settings'
import { Analytics } from '@vercel/analytics/react';
function Protected({children}:{children:React.ReactNode}){return localStorage.getItem('minierp_session')?<>{children}</>:<Navigate to="/" replace/>}
function LoginGuard(){return <Login/>}
export default function App(){return <ERPProvider><BrowserRouter><Routes>
<Route path="/" element={<LoginGuard/>}/>
<Route element={<Protected><Layout/></Protected>}>
 <Route path="/dashboard" element={<Dashboard/>}/><Route path="/inventory" element={<Inventory/>}/>
 <Route path="/sales" element={<SalesList/>}/><Route path="/sales/new" element={<NewOrder/>}/><Route path="/sales/:id" element={<OrderDetail/>}/>
 <Route path="/customers" element={<Customers/>}/><Route path="/customers/:id" element={<CustomerDetail/>}/>
 <Route path="/purchasing" element={<Purchasing/>}/><Route path="/finance" element={<Finance/>}/><Route path="/hr" element={<HR/>}/>
 <Route path="/reports" element={<Reports/>}/><Route path="/settings" element={<Settings/>}/>
</Route>
<Route path="*" element={<Navigate to="/" replace/>}/>
</Routes><Analytics /></BrowserRouter></ERPProvider>}
