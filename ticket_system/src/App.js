//import logo from './logo.svg';
import './App.css';
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router";
function App() {
  // return (
  //   <div className="min-h-screen ">
  //     <div className="grid grid-cols-2 md:grid-cols-2 gap-2  shadow rounded-lg overflow-hidden">
  //       {/* Image Section */}
  //       <div className="min-h-screen">
  //         <img
  //           src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
  //           alt="Register"
  //           className="h-full object-cover"
  //         />
  //       </div>
  //       <div className='flex items-center justify-center'>
  //       <Login />
  //       </div>
  //     </div>
  //   </div>
  // );
 
  return(  
  <BrowserRouter>
    <AppRouter />
  </BrowserRouter>);
}

export default App;
