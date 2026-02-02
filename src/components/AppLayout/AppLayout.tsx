import { PropsWithChildren } from "react";
import Navbar from "../Navbar";

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}
