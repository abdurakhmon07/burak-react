import React from "react";
import "../css/app.css";
import { Container } from "@mui/material";
import { RippleBadge } from "./MaterialTheme/styled";
import { Link, Route, Switch, useLocation } from "react-router-dom";

import  HomePage  from "./screens/homePage/index";
import  ProductsPage  from "./screens/productsPage";
import  OrdersPage  from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import  Footer  from "./components/footer";
import  HomeNavbar  from "./components/headers/HomeNavbar";
import  OtherNavbar  from "./components/headers/OtherNavbar";
import "../css/index.css";
import "../css/navbar.css";
import "../css/footer.css";
import  HelpPage  from "./screens/helpPage";

function App() {
  const location = useLocation();
  console.log("locatoin:", location);

  return (
    <>
      {location.pathname === "/" ? <HomeNavbar/> : <OtherNavbar />}
      <Switch>
        <Route path="/products">
          <ProductsPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route path="/">
          <HomePage />
        </Route>
      </Switch>
      <Footer />
    </>
  );
}



export default App;
