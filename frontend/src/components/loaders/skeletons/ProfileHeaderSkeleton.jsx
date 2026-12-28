import styles from "./ProfileHeaderSkeleton.module.css";

function ProfileHeaderSkeleton() {
  return (
    <div className={styles.container} role="status" aria-busy="true" aria-label="Loading profile">
      <span className={styles.srOnly}>Loading profile</span>
      <div className={`${styles.skeleton} ${styles.avatar}`} aria-hidden="true" />
      <div className={styles.userData} aria-hidden="true">
        <div className={`${styles.skeleton} ${styles.displayNameBar}`} />
        <div className={`${styles.skeleton} ${styles.userNameBar}`} />
        <div className={styles.links}>
          <div className={`${styles.skeleton} ${styles.buttonBar}`} />
          <div className={`${styles.skeleton} ${styles.buttonBar}`} />
        </div>
      </div>
    </div>
  );
}

export default ProfileHeaderSkeleton;
