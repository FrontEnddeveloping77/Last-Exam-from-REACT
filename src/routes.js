import React from "react";
import { useRoutes } from "react-router-dom";
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Service from './Pages/Service/Service';
import Contact from './Pages/Contact/Contact';
import Blog from './Pages/Blog/Blog';
import SingleBlog from './Pages/SingleBlog/SingleBlog';
import Team from './Pages/Team/Team';
import Price from './Pages/Price/Price';
import Elements from './Pages/Elements/Elements';

export const Routes = () => {
    const PublicRoute = [
        {
            children: [
                { path: "/", element: <Home /> },
                { path: "/about", element: <About /> },
                { path: "/service", element: <Service /> },
                { path: "/contact", element: <Contact /> },
                { path: "/blog", element: <Blog /> },
                { path: "/singleblog", element: <SingleBlog /> },
                { path: "/team", element: <Team /> },
                { path: "/price", element: <Price /> },
                { path: "/elements", element: <Elements /> },
            ],
        },
    ];

    return useRoutes(PublicRoute);
};
