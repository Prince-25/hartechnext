"use client";

import { useContext } from "react";
import AppContext from "../context/AppContext";
import Spinner from "../widgets/Spinner";

export default function LoaderWrapper({ children }: { children: React.ReactNode }) {
  const { loader } = useContext(AppContext);

  return (
    <>
      {loader && <Spinner />}
      {children}
    </>
  );
}