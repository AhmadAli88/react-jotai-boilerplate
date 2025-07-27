import React from "react";
import { useAtom } from "jotai";
import Swal from "sweetalert2";
import { clearUserAtom } from "../../atoms/authAtoms";

export function SignOut() {
  const [, clearUser] = useAtom(clearUserAtom);
  
  function logout() {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#E6A481",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        clearUser(); // This will clear Jotai atoms and localStorage
        window.location.href = "/";
      }
    });
  }

  return (
    <div
      onClick={logout}
      style={{ cursor: "pointer", color: "red" }}
    >
      Log out
    </div>
  );
}
