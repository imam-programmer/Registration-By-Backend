import React from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './Root/RootLayout';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import EmailVerify from "./pages/EmailVerify"
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import NewPasswordPage from './pages/NewPasswordPage';
import ProfilePage from './pages/ProfilePage';
const App = () => {
  const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: RegistrationPage },
      { path: "/login", Component: LoginPage },
      {path:"*",Component:NotFoundPage},
      {path:"/email-verify/:id",Component:EmailVerify},
      {path:"/forgot-password",Component:ForgotPasswordPage},
      {path:"/forgot-password/:id",Component:NewPasswordPage},
      {path:"/profile",Component:ProfilePage}

    ],
  },
]);
  return (
    <RouterProvider router={router}/>
  )
}

export default App