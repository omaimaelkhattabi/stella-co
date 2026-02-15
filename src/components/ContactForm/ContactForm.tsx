import cn from "classnames";

import styles from "./contactForm.module.scss";
import { ComponentPropsWithRef } from "react";
export type ContactFormProps = ComponentPropsWithRef<"div">;

function ContactForm({ className, ...props }: ContactFormProps) {
  return (
    <div className={cn(styles.contactForm, className)} {...props}>
      ContactForm
    </div>
  );
}

export default ContactForm;
