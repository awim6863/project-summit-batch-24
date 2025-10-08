import { useEffect } from "react";
import SignIn from "./components/sign-in";
import './index.css'
import { loadConfig } from "./api/axiosInstance";
import "regenerator-runtime/runtime";

export default function Root() {
   useEffect(()=> {
    loadConfig();
  }, []);
  return (
    <>
      <SignIn/>
    </>
  );
}
