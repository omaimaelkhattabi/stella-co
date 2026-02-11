import cn from "classnames";

import styles from "./servicesList.module.scss";
import { ComponentPropsWithRef } from "react";
import useServices from "@/hooks/useServices";
import ServiceCard from "../ServiceCard";

export type ServicesListProps = ComponentPropsWithRef<"div">;
export default function ServicesList({ className, ...props }: ServicesListProps) {
  const { data: Services, isLoading, isError } = useServices();

  if (isLoading) {
    return (
      <div className={cn(styles.servicesList, className)} {...props}>
        Loading...
      </div>
    );
  }

  return (
    <div className={cn(styles.servicesList, className)} {...props}>
      <div className={"row align-items-stretch"}>
        {Services?.map((service, index) => (
          <div className="col" key={service.id}>
            <ServiceCard {...service} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
