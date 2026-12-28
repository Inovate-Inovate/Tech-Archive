import styles from "./PostPageSkeleton.module.css";

function PostPageSkeleton({ leftSidebarClassName }) {
  return (
    <div role="status" aria-busy="true" aria-label="Loading post">
      <span className={styles.srOnly}>Loading post</span>

      {/* Left sidebar */}
      <div className={leftSidebarClassName} aria-hidden="true">
        <div className={styles.sideBar}>
          <div className={styles.sideBarInner}>
            <div className={`${styles.skeleton} ${styles.sectionLabelBar}`} />
            <div className={styles.sectionOptions}>
              <div className={`${styles.skeleton} ${styles.sectionOptionBar}`} />
              <div className={`${styles.skeleton} ${styles.sectionOptionBar}`} />
              <div className={`${styles.skeleton} ${styles.sectionOptionBar}`} />
              <div className={`${styles.skeleton} ${styles.sectionOptionBar}`} />
            </div>
          </div>
          <div className={styles.hr} />
          <div className={styles.githubRow}>
            <div className={`${styles.skeleton} ${styles.githubCircle}`} />
            <div className={`${styles.skeleton} ${styles.githubBar}`} />
          </div>
          <div className={styles.hr} />
          <div className={styles.collaborations}>
            <div className={`${styles.skeleton} ${styles.descBar}`} />
            <div className={`${styles.skeleton} ${styles.collabTitleBar}`} />
            <div className={styles.authorRow}>
              <div className={`${styles.skeleton} ${styles.authorCircle}`} />
              <div className={`${styles.skeleton} ${styles.authorNameBar}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Post details header */}
      <div className={styles.detailsContainer} aria-hidden="true">
        <div className={styles.backAndToc}>
          <div className={`${styles.skeleton} ${styles.backBar}`} />
          <div className={`${styles.skeleton} ${styles.tocBar}`} />
        </div>
        <div className={`${styles.skeleton} ${styles.titleBar}`} />
        <div className={`${styles.skeleton} ${styles.titleBar} ${styles.titleBarSecond}`} />
        <div className={styles.tagsAndBookmark}>
          <div className={`${styles.skeleton} ${styles.tagBar}`} />
          <div className={`${styles.skeleton} ${styles.tagBar}`} />
          <div className={`${styles.skeleton} ${styles.tagBar}`} />
          <div className={`${styles.skeleton} ${styles.bookmarkCircle}`} />
        </div>
        <div className={styles.authorsContainer}>
          <div className={`${styles.skeleton} ${styles.authorLabelBar}`} />
          <div className={styles.authorChip}>
            <div className={`${styles.skeleton} ${styles.authorCircle}`} />
            <div className={`${styles.skeleton} ${styles.authorNameBar}`} />
          </div>
        </div>
        <div className={`${styles.skeleton} ${styles.dateBar}`} />
      </div>

      {/* Content */}
      <div className={styles.contentContainer} aria-hidden="true">
        <div className={styles.contentHeader}>
          <div className={`${styles.skeleton} ${styles.sectionTitleBar}`} />
          <div className={`${styles.skeleton} ${styles.readTimeBar}`} />
        </div>
        <div className={styles.content}>
          <div className={`${styles.skeleton} ${styles.lineBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar} ${styles.lineBarShort}`} />
          <div className={`${styles.skeleton} ${styles.imageBlock}`} />
          <div className={`${styles.skeleton} ${styles.subheadingBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar}`} />
          <div className={`${styles.skeleton} ${styles.lineBar} ${styles.lineBarShort}`} />
        </div>
      </div>

      {/* Prev/Next buttons */}
      <div className={styles.navButtons} aria-hidden="true">
        <div className={`${styles.skeleton} ${styles.navButtonBar}`} />
        <div className={`${styles.skeleton} ${styles.navButtonBar}`} />
      </div>
    </div>
  );
}

export default PostPageSkeleton;
