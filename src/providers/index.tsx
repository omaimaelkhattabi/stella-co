import { PropsWithChildren } from "react";
import ReactQueryProvider from "./ReactQueryProvider";
import TrpcProvider from "./TrpcProvider";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <TrpcProvider>
      <ReactQueryProvider>{children}</ReactQueryProvider>
    </TrpcProvider>
  );
}
