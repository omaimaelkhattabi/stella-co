"use client";

import styles from "./contactForm.module.scss";
import Input from "../UI/Input";
import { SubmitHandler, useForm } from "react-hook-form";
import { Request } from "@/types/Requests";

export default function ContactForm() {
  const {
    register,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Request>({
    defaultValues: {
      fullname: "",
      email: "",
      phone: "",
      location: "Stockholm",
    },
  });

  const onSubmit: SubmitHandler<Request> = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      // throw new Error();
      console.log(data);
    } catch (error) {
      setError("root", {
        message: "This email is already in use",
      });
    }
  };
  return (
    <form className={styles.contactForm} onSubmit={handleSubmit(onSubmit)}>
      <Input
        id="fullname"
        label="Full Name"
        {...register("fullname", {
          required: "Full name is required",
          minLength: {
            value: 3,
            message: "Full name must be at least 3 characters long",
          },
        })}
        error={errors.fullname}
      />
      <Input
        id="email"
        label="Email Address"
        {...register("email", {
          required: "Email is required",
          validate: (value) => {
            if (!value.includes("@")) {
              return "Please enter a valid email address";
            }

            return true;
          },
        })}
        error={errors.email}
      />
      <Input
        id="phone"
        label="Phone Number"
        {...register("phone", {
          required: "Phone number is required",
        })}
        error={errors.phone}
      />
      <Input
        id="location"
        label="Location"
        {...register("location", {
          required: "Location is required",
          validate: (value) =>
            ["Stockholm", "Malmo", "Norkopping"].includes(value) || "Invalid location",
        })}
        error={errors.location}
      />
      {errors.root && <p className={styles.input_error}>{errors.root.message}</p>}
      <button disabled={isSubmitting} type="submit" className={styles.contactForm_submitButton}>
        {isSubmitting ? "Submitting..." : "Request a Consultation"}
      </button>
    </form>
  );
}
