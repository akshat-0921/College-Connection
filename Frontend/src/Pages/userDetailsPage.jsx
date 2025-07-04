import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "../components/HomePage/Header";
import Footer from "../components/GeneralComponents/Footer";
import UserDetail from "../components/ProfilePage/userDetails";



const userDetailsPage = () => {

  return (
    <>
      <Header />
      <UserDetail />
      <Footer />
    </>
  );
};

export default userDetailsPage;

