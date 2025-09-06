import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import Page2 from './Page2.jsx';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import {DataProvider} from "./context/DataContext";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
    {
    path: "/Page2",
    element: <Page2/>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <DataProvider>  
   <RouterProvider router={router} />
   </DataProvider>
  </StrictMode>,
)
