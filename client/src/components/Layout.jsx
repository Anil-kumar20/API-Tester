import React from "react";
import TopNavbar from "./TopNavbar";

export default function Layout({ children }) {
  return (
    <>
      <TopNavbar />
      <div>{children}</div>
    </>
  );
}
