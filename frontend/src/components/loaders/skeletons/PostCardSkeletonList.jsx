import PostCardSkeleton from "./PostCardSkeleton";
import styles from "./PostCardSkeleton.module.css";

function PostCardSkeletonList({ count = 3, className, label = "Loading posts" }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={className}>
      <span className={styles.srOnly}>{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <PostCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default PostCardSkeletonList;
