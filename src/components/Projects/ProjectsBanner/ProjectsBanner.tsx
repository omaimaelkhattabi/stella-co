import { MdOutlineSettings } from "react-icons/md";

import styles from "./projectsBanner.module.scss";
import BaseLink from "../../UI/BaseLink/BaseLink";

export default function ProjectsBanner() {
  return (
    <div className="row">
      <div className="col">
        <h2 className={styles.projectsBanner_title}>
          Bringing timeless elegance and natural beauty to your space
        </h2>
      </div>
      <div className="col">
        <div className={styles.projectsBanner_content}>
          <p>
            Creating spaces that blend classic elegance with the serenity of nature, for a home or
            office that feels both refined and inviting.
          </p>
          <BaseLink href="contact" className={styles.projectsBanner_link}>
            <MdOutlineSettings /> Design yours
          </BaseLink>
        </div>
      </div>
    </div>
  );
}
