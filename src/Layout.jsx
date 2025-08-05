import React, {createContext, useContext, useEffect, useState } from "react";

import LeftBar from "./Components/LeftBar/LeftBar";
import RightBar from "./Components/RightBar/RightBar";
import axios from "axios";

export const dataContext = createContext();

const Layout = () => {
  const [list, setList] = useState([]);
  const [err, setErr] = useState("");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState(0);
  const [showHistory, setShowHistory] = useState(false);

  // console.log(user);

  const [load, setLoad] = useState(false);



    // fetch users list
    async function fetchUsersList(username) {
      setErr("");
      try {
        setLoad(true);
        const res = await axios.get(
          `https://api.github.com/search/users?q=${username}`,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
  
        const usersList = res.data.items;
        setList(usersList);
        setShowHistory(false);
        setPage(1);
        setLoad(false);
      } catch (error) {
        console.log(error);
        console.log(error.message);
                setErr(error?.response?.data?.message);

        setLoad(false);
      }
    }
  
    //fetch next page
  
    async function fetchNextpage(username, pageNo) {
      setErr("");
      try {
        setLoad(true);
        const res = await axios.get(
          `https://api.github.com/search/users?q=${username}&page=${pageNo}`,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
  
        const usersList = res.data.items;
        setList((prev) => usersList);
        setLoad(false);
      } catch (error) {
        console.log(error.message);
        console.log(error);
  
               setErr(error?.response?.data?.message);

        setLoad(false);
      }
    }
    //fetch Previous page
  
    async function fetchPreviouspage(username, pageNo) {
      setErr("");
      setLoad(true);
  
      try {
        const res = await axios.get(
          `https://api.github.com/search/users?q=${username}&page=${pageNo}`,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
  
        const usersList = res.data.items;
        setList((prev) => usersList);
        setLoad(false);
      } catch (error) {
        console.log(error.message);
              setErr(error?.response?.data?.message);

        setLoad(false);
      }
    }
    //fetch single user
  
    async function fetchSingleuser(username) {
      setErr("");
      setLoad(true);
  
      try {
        const res = await axios.get(
          `https://api.github.com/users/${username}`,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
  
        const usersList = res.data;

        // console.log(res.data);
        
        
        setUser((prev) => usersList);
        setLoad(false);
      } catch (error) {
        console.log(error);
        setErr(error?.response?.data?.message);
        setLoad(false);
      }
    }
  

  return (
    <dataContext.Provider value={
      {list,err,user,page,setPage,load,showHistory,setShowHistory,fetchUsersList,fetchNextpage,fetchPreviouspage,fetchSingleuser}
      }>
      <div className="layout-wrapper">
        <LeftBar />
        <RightBar />
      </div>
    </dataContext.Provider>
  );
};

export default Layout;
