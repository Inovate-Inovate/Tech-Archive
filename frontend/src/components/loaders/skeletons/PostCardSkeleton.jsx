import styles from "./PostCardSkeleton.module.css";

function PostCardSkeleton() {
  return (
    <div className={styles.container} aria-hidden="true">
      <div className={`${styles.skeleton} ${styles.thumbnail}`} />
      <div className={styles.postDetailsContainer}>
        <div className={`${styles.skeleton} ${styles.avatar}`} />
        <div className={styles.postDetails}>
          <div className={`${styles.skeleton} ${styles.titleBar}`} />
          <div className={`${styles.skeleton} ${styles.titleBar} ${styles.titleBarSecond}`} />
          <div className={styles.authorAndTime}>
            <div className={`${styles.skeleton} ${styles.authorBar}`} />
            <div className={`${styles.skeleton} ${styles.timeBar}`} />
          </div>
          <div className={styles.tagsAndSave}>
            <div className={styles.tagContainer}>
              <div className={`${styles.skeleton} ${styles.tagBar}`} />
              <div className={`${styles.skeleton} ${styles.tagBar}`} />
              <div className={`${styles.skeleton} ${styles.tagBar}`} />
            </div>
            <div className={`${styles.skeleton} ${styles.bookmark}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostCardSkeleton;
