import css from "./style.module.css";

import React from "react";

import Header from "../header";
import Navbar from "../navbar";

const BaseLayout = () => {
  return (
    <div className={css.root}>
      <Header />
      <Navbar />
    </div>
  );
};

export default BaseLayout;
