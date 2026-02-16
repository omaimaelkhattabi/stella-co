"use client";

import styles from "./contactForm.module.scss";
import Input from "../UI/Input";
import { SubmitHandler, useForm } from "react-hook-form";
import { requestSchema } from "@/types/schema";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { trpc } from "@/app/_trpc/client";

type Request = z.infer<typeof requestSchema>;

export default function ContactForm() {
  const getRequests = trpc.getRequests.useQuery();
  const addRequest = trpc.addRequest.useMutation({
    onSettled: () => {
      getRequests.refetch();
    },
  });
  const {
    register,
    setError,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Request>({
    defaultValues: {
      location: "Stockholm",
    },
    resolver: zodResolver(requestSchema),
  });

  const onSubmit: SubmitHandler<Request> = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      // throw new Error();
      console.log(data);
      await addRequest.mutateAsync(data);
      reset();
    } catch (error) {
      setError("root", {
        message: "This email is already in use",
      });
    }
  };
  return (
    <form className={styles.contactForm} onSubmit={handleSubmit(onSubmit)}>
      <Input id="fullname" label="Full Name" {...register("fullname")} error={errors.fullname} />
      <Input id="email" label="Email Address" {...register("email")} error={errors.email} />
      <Input id="phone" label="Phone Number" {...register("phone")} error={errors.phone} />
      <Input id="location" label="Location" {...register("location")} error={errors.location} />
      {/* {errors.root && <p className={styles.input_error}>{errors.root.message}</p>} */}
      <button disabled={isSubmitting} type="submit" className={styles.contactForm_submitButton}>
        {isSubmitting ? "Submitting..." : "Request a Consultation"}
      </button>
    </form>
  );
}
