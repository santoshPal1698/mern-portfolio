import React, { Suspense, useState } from "react";
import ScrollToTopButton from "./Components/sections/ScrollToTopButton";
import allRoutes from "./Routes/routes";
import Spin_loader from "./Components/Spin-loader";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DataFetcher from "./services/DataFetcher";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./Components/Protected/Protectedroute";

const App = () => {
  return (
    <>
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <DataFetcher />
        <ScrollToTopButton />
        <Suspense fallback={<Spin_loader />}>
          <ToastContainer
            position="top-right"
            autoClose={1000}
            theme="dark"
            newestOnTop
            pauseOnHover
          />
          <Routes>
            {allRoutes.map((route, index) => (
              <Route element={route.protected ? <ProtectedRoute/>:null}>
               <Route
                key={index}
                path={route.path}
                element={<route.element />}
              />
            </Route>
            ))}
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
};

export default App;
