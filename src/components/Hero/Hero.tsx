import cn from "classnames";
import styles from "./hero.module.scss";
import { ComponentPropsWithRef } from "react";

type HeroProps = ComponentPropsWithRef<"div">;

export default function Hero({ className, ...props }: HeroProps) {
  return (
    <div className={cn(styles.hero, className)} {...props}>
      <div className={styles.hero_container}>
        <h1 className={styles.hero_title}>
          Crafting your dream <br /> space, inside and out
        </h1>
        <p className={styles.hero_description}>
          Transforming interiors through personalized design solutions, turning your vision into
          reality for both indoor and outdoor spaces.
        </p>
      </div>
    </div>
  );
}
