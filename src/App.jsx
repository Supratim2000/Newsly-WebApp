import Heading from "./components/Heading.jsx";
import Content from "./components/Content.jsx";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import { useState } from "react";

function App() {
  const [fetchedNews, setFetchedNews] = useState([]);

  const fetchedNewsData = (data) => {
    if (data instanceof Error) {
      toast.error(`Something went wrong: ${data}`);
    } else if (data && data.code === 400 && data.type === "BlankError") {
      toast.info(`Input field can't be empty`);
    } else {
      setFetchedNews(data);
    }
  };

  return (
    <div className="master-container">
      <ToastContainer position="top-center" />
      <Heading fetchedNewsData={fetchedNewsData} />
      <Content newsList={fetchedNews} />
    </div>
  );
}

export default App;
