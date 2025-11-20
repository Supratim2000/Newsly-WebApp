import styles from "../styles/NewsItem.module.css";

const NewsItem = ({ article }) => {
  return (
    <div className={styles["card-conainer"]}>
      <div
        className={styles["card-image-container"]}
        style={{
          backgroundImage: `url(${article.urlToImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
      <div className={styles["card-content-container"]}>
        <div
          className={`${styles["card-content-heading"]} ${styles["limit-lines-3"]}`}
        >
          {article.title}
        </div>
        <div
          className={`${styles["card-content-description"]} ${styles["limit-lines-7"]}`}
        >
          {article.content}
        </div>
        <div className={styles["card-footer"]}>
          <div className={styles["card-author"]}>
            <span className={styles["limit-lines-1"]}>
              Author: {article.author ? article.author: "Not Present"}
            </span>
          </div>
          <div className={styles["card-article-button"]}>
            <button
              className={styles["article-button-style"]}
              onClick={() => window.open(article.url, "_blank")}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;
