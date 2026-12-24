// import React from 'react'
// import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router/dom";
// import RootLayout from './Root/RootLayout';
// import RegistrationPage from './pages/RegistrationPage';
// import LoginPage from './pages/LoginPage';
// import NotFoundPage from './pages/NotFoundPage';
// import EmailVerify from "./pages/EmailVerify"
// import ForgotPasswordPage from './pages/ForgotPasswordPage';
// import NewPasswordPage from './pages/NewPasswordPage';
// import ProfilePage from './pages/ProfilePage';
// const App = () => {
//   const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: RootLayout,
//     children: [
//       { index: true, Component: RegistrationPage },
//       { path: "/login", Component: LoginPage },
//       {path:"*",Component:NotFoundPage},
//       {path:"/email-verify/:id",Component:EmailVerify},
//       {path:"/forgot-password",Component:ForgotPasswordPage},
//       {path:"/forgot-password/:id",Component:NewPasswordPage},
//       {path:"/profile",Component:ProfilePage}

//     ],
//   },
// ]);
//   return (
//     <RouterProvider router={router}/>
//   )
// }

// export default App

import React from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./Root/RootLayout";
import ProtectedRoute from "./components/ProtectedRoute"; // tomar file er path dao

// page ta dorkar holei shudhu load hobe
const lazyPage = (load) => async () => ({ Component: (await load()).default });

const PageLoader = () => (
    <div className="flex min-h-dvh items-center justify-center bg-[#03040f]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400" />
    </div>
);

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        HydrateFallback: PageLoader,
        children: [
            { index: true, lazy: lazyPage(() => import("./pages/RegistrationPage")) },
            { path: "login", lazy: lazyPage(() => import("./pages/LoginPage")) },
            { path: "email-verify/:id", lazy: lazyPage(() => import("./pages/EmailVerify")) },
            { path: "forgot-password", lazy: lazyPage(() => import("./pages/ForgotPasswordPage")) },
            { path: "forgot-password/:id", lazy: lazyPage(() => import("./pages/NewPasswordPage")) },
            {
                Component: ProtectedRoute,
                children: [
                    { path: "profile", lazy: lazyPage(() => import("./pages/ProfilePage")) },
                ],
            },
            { path: "*", lazy: lazyPage(() => import("./pages/NotFoundPage")) },
        ],
    },
]);

const App = () => <RouterProvider router={router} />;

export default App;