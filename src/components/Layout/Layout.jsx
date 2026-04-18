import React from "react";
import Styles from "./Layout.module.css";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      <ScrollRestoration />
      <Navbar />
      <Outlet></Outlet>
      <Footer />
    </>
  );
}
