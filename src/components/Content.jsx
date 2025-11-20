import NewsItem from "./NewsItem.jsx";
import styles from "../styles/Content.module.css";
import Aurora from "./background/Aurora.jsx";
import Plasma from "./background/Plasma.jsx";

const Content = ({ newsList }) => {
  console.log(newsList);
  if (newsList.length === 0) {
    return (
      <div className={styles["content-container"]}>
        <div
          style={{
            position: "absolute",
            width: "100vw",
            height: "100vh",
          }}
        >
          <Plasma
            color="#7ef500"
            speed={1.1}
            direction="pingpong"
            scale={2}
            opacity={1}
            mouseInteractive={true}
          />
        </div>
        <div
          className={styles["blank-content"]}
          style={{ pointerEvents: "none" }}
        >
          <div className={styles["welcome-newsly"]}>Welcome to Newsly!!</div>
          <div className={styles["description-newsly"]}>
            Your centralized information center about world!
          </div>
        </div>
      </div>
    );
  } else if (newsList?.articles?.length === 0) {
    return (
      <div className={styles["content-container"]}>
        <div
          style={{
            position: "absolute",
            zIndex: 0,
            width: "100vw",
            height: "100vh",
          }}
        >
          <Plasma
            color="#a4ff8a"
            speed={1.1}
            direction="pingpong"
            scale={2}
            opacity={1}
            mouseInteractive={true}
          />
        </div>
        <div
          className={styles["blank-content"]}
          style={{ pointerEvents: "none" }}
        >
          <div className={styles["info-not-found-style"]}>
            Information not found regarding searched keyword!
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className={styles["content-container"]}>
        {newsList?.articles?.map((article) => {
          return <NewsItem article={article}></NewsItem>;
        })}
      </div>
    );
  }
};

export default Content;
