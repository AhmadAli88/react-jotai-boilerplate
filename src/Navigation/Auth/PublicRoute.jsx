import React from "react";
import { useAtom } from "jotai";
import { LoaderPageWithoutBG } from "../../assets/genericComponents/Loader";
import { isAuthenticatedAtom } from "../../atoms/authAtoms";

function PublicRoute({ children }) {
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);
  const jwtToken = JSON.parse(localStorage.getItem("dummy_user"));
  
  if (isAuthenticated || jwtToken) {
    return (window.location.href = "/dashboard");
  } else {
    return (
      <>
        {isAuthenticated || jwtToken ? <LoaderPageWithoutBG /> : null}
        {children}
      </>
    );
  }
}

export default PublicRoute;
