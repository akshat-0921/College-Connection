import React, { useState } from "react";
import Header from "../components/HomePage/Header.jsx";
import Body from "../components/HomePage/Body.jsx";
import Footer from "../components/GeneralComponents/Footer.jsx";

const HomePage = () => {
  const [searchResults, setSearchResults] = useState([]);

  return (
    <>
      <Header setSearchResults={setSearchResults} />
      <Body searchResults={searchResults} />
      <Footer />
    </>
  );
};

export default HomePage;
