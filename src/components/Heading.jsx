import { useState } from "react";
import axios from "axios";
import HeadingStyle from "../styles/Heading.module.css";
import API_KEY from "../constants/util.js";

const Heading = ({ fetchedNewsData }) => {
  const [searcQuery, setSearchQuery] = useState("");

  const searchNews = (query) => {
    if (query.length === 0) {
      let blankError = {
        message: "Search button can't be blank",
        code: 400,
        type: "BlankError",
      };
      fetchedNewsData(blankError);
    } else {
      axios
        .get("https://newsapi.org/v2/everything", {
          params: {
            q: query,
            apiKey: API_KEY,
          },
        })
        .then((response) => {
          fetchedNewsData(response.data);
        })
        .catch((error) => {
          fetchedNewsData(error);
        });
    }
  };

  return (
    <div className={HeadingStyle["header-container"]}>
      <div className={HeadingStyle["heading-text"]}>Newsly</div>
      <div className={HeadingStyle["search-container"]}>
        <input
          type="text"
          placeholder="Search News..."
          className={HeadingStyle["search-field-style"]}
          onChange={(event) => {
            setSearchQuery(event.target.value);
          }}
        />
        <button
          className={HeadingStyle["search-button-style"]}
          onClick={() => searchNews(searcQuery)}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Heading;
