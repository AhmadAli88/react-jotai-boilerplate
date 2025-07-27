import React from "react";
import { Navigate } from "react-router-dom";
import { useAtom } from "jotai";
import { PATH } from "../../../config";
import { ParentComponentWithSideBar } from "../../assets/genericComponents/ParentComponentWithSideBar";
import { isAuthenticatedAtom } from "../../atoms/authAtoms";

function PrivateRoute({ children }) {
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);
  const jwtToken = JSON.parse(localStorage.getItem("dummy_user"));
  console.log("jwtToken", jwtToken);
  
  if (isAuthenticated || jwtToken) {
    return <ParentComponentWithSideBar>{children}</ParentComponentWithSideBar>;
  } else {
    return <Navigate to={PATH.SIGN_IN} replace />;
  }
}

export default PrivateRoute;
