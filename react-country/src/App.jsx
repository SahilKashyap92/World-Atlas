import {createBrowserRouter, RouterProvider} from "react-router-dom";
import "./App.CSS";
import { About } from "./Pages/About";
import { Country } from "./Pages/Country";
import { Home } from "./Pages/HomePage";
import { Contact } from "./Pages/Contact";
import { AppLayout } from "./component/Layout/AppLayout";
import { Errorpage } from "./Pages/ErrorPage";
import { CountryDetails } from "./component/Layout/CountryDetails";

const router = createBrowserRouter([
  {
    path:"/",
    element:<AppLayout />,
    errorElement: <Errorpage />,
    children:[
        {
          path:'/',
          element: <Home/>
        },
        {
          path:'about',
          element: <About/>
        },
        {
          path:'country',
          element: <Country/>
        },
        {
          path:'country/:id',
          element: <CountryDetails/>
        },
        {
          path:'contact',
          element: <Contact/>
        }
      ]
  }
]);

const App = () =>{
  return <RouterProvider router={router}></RouterProvider>
};

export default App; 