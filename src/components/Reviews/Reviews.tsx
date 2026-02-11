import cn from "classnames";
import { HiChevronDoubleLeft, HiChevronDoubleRight } from "react-icons/hi";
import { ComponentPropsWithRef, useState } from "react";

import styles from "./reviews.module.scss";
import Testimonial from "./Testimonial";
import useReviews from "@/hooks/useReviews";

export type ReviewsProps = ComponentPropsWithRef<"div">;
export default function Reviews({ className, ...props }: ReviewsProps) {
  const { data: reviews = [], isLoading, isError } = useReviews();
  const [reviewIndex, setReviewIndex] = useState(0);
  const selectedReview = reviews?.[reviewIndex];

  if (isLoading) {
    return (
      <div className={cn(styles.reviews, className)} {...props}>
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div className={cn(styles.reviews, className)} {...props}>
        Error loading reviews
      </div>
    );
  }
  function moveBack() {
    setReviewIndex((prevIndex) => (prevIndex === 0 ? reviews.length - 1 : prevIndex - 1));
  }
  function moveNext() {
    setReviewIndex((prevIndex) => (prevIndex === reviews.length - 1 ? 0 : prevIndex + 1));
  }

  return (
    <div className={cn(styles.reviews, className)} {...props}>
      <div className="container">
        <div className={styles.reviews_container}>
          <button type="button" className={styles.reviews_previousButton} onClick={moveBack}>
            <HiChevronDoubleLeft className={styles.reviews_icon} />
          </button>
          <Testimonial name={selectedReview?.name} review={selectedReview?.review} />
          <button type="button" className={styles.reviews_nextButton} onClick={moveNext}>
            <HiChevronDoubleRight className={styles.reviews_icon} />
          </button>
        </div>
      </div>
    </div>
  );
}
