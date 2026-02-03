import cn from "classnames";
import { ComponentPropsWithRef } from "react";

import styles from "./projects.module.scss";
import ProjectsGallery from "./ProjectsGallery";
import ProjectsBanner from "./ProjectsBanner";
export type ProjectsProps = ComponentPropsWithRef<"div">;
export default function Projects({ className, ...props }: ProjectsProps) {
  return (
    <div className={cn(styles.projects, className)} {...props}>
      <div className="container">
        <ProjectsBanner />
        <ProjectsGallery />
      </div>
    </div>
  );
}
