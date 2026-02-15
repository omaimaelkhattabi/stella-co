import cn from "classnames";

import styles from "./contact.module.scss";
import { ComponentPropsWithRef } from "react";
import ContactForm from "../ContactForm";

export type ContactProps = ComponentPropsWithRef<"div">;
export default function Contact({ className, ...props }: ContactProps) {
  return (
    <div className={cn(styles.contact, className)} {...props}>
      <div className="container">
        <div className="row">
          <div className="col-4">
            <img src="/assets/contact.jpg" alt="Contact" className={styles.contact_image} />
          </div>
          <div className="col">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
