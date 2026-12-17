import { Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './views/Home';
import Pricing from './views/Pricing';
import Blog from './views/Blog';
import Login from './views/Login';
import SignUp from './views/SignUp';
import NotFound from  './views/NotFound';
import Privacy from   './views/Privacy';
import Terms from     './views/Terms';
import Aboutus from   './views/Aboutus';
import Name from './views/name';





import ProtectedRoute from './components/ProtectedRoute';




import Docs from './views/Docs';




import DashboardC from './views/DashboardC';


import PricingBasic from './views/PricingBasic';
import PricingEnterprice from './views/PricingEnterprice';
import PricingPro from './views/PricingPro';









function App() {
  return (  
    <Routes>
     <Route path="/admin/*" element={<DashboardC />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Blog />} />
        <Route path="docs" element={<Docs />} />

          
        
          
            
          
        
          
      <Route path="pricing" element={<Pricing />} />
     
      
        <Route element={<ProtectedRoute />}>

 <Route path="pricing/basic" element={<PricingBasic />} />
                    <Route path="pricing/standard" element={<PricingEnterprice />} />
                    <Route path="pricing/premium" element={<PricingPro />} />
        <Route path="/pages/name" element={<Name />} />
   



        
      
          



        
          
        </Route>
        
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="privacy" element={<Privacy/>} />
        <Route path="terms" element={<Terms/>} />
        <Route path="aboutus" element={<Aboutus/>} />
        
        
        <Route path="*" element={<NotFound />} />
      
      
      


      </Route>
    </Routes>
  );
}

export default App;