import { Route } from "react-router-dom";
import HomePage from "../pages/home";
import MovieDetailPage from "../pages/movie-detail";
import HomeTemplate from "../templates/HomeTemplate";
import AuthTemplate from "../templates/AuthTemplate";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import AuthCheck from "../HOC/AuthCheck";
import UserInfoPage from "../pages/info-user";
import BookingrPage from "../pages/booking";
import PaymentPage from "../pages/payment";
import SuccessPage from "../pages/success";
import CheckoutPage from "../pages/checkout";

const routers = [
  {
    path: "",
    element: <HomeTemplate />,
    child: [
      {
        path: "",
        element: <HomePage />,
      },
      {
        path: "/detail/:movieId",
        element: (
          <AuthCheck isNeedLogin={true}>
            <MovieDetailPage />
          </AuthCheck>
        ),
      },
      {
        path: "/info",
        element: (
          <AuthCheck isNeedLogin={true}>
            <UserInfoPage />
          </AuthCheck>
        ),
      },
    ],
  },
  {
    path: "",
    element: <AuthTemplate />,
    child: [
      {
        path: "/login",
        element: (
          <AuthCheck isNeedLogin={false}>
            <LoginPage />
          </AuthCheck>
        ),
      },
      {
        path: "/register",
        element: (
          <AuthCheck isNeedLogin={false}>
            <RegisterPage />
          </AuthCheck>
        ),
      },
      {
        path: "/booking",
        element: (
          <AuthCheck isNeedLogin={false}>
            <BookingrPage />
          </AuthCheck>
        ),
      },
      {
        path: "/checkout",
        element: (
          <AuthCheck isNeedLogin={false}>
            <CheckoutPage />
          </AuthCheck>
        ),
      },
      {
        path: "/payment",
        element: (
          <AuthCheck isNeedLogin={false}>
            <PaymentPage />
          </AuthCheck>
        ),
      },
      {
        path: "/success",
        element: (
          <AuthCheck isNeedLogin={false}>
            <SuccessPage />
          </AuthCheck>
        ),
      },
    ],
  },
];

export const renderRoutes = () => {
  return routers.map((template, index) => {
    return (
      <Route key={index} path={template.path} element={template.element}>
        {template.child.map((item, indexChild) => {
          return (
            <Route key={indexChild} path={item.path} element={item.element} />
          );
        })}
      </Route>
    );
  });
};
