import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import "./leftBar.css";
import axios from "axios";
import { dataContext } from "../../Layout";
const LeftBar = () => {
  //get datas from useContext

  const inputRef = useRef(null)
  const historyRef = useRef(null)
  const {
    list,
    err,
    user,
    page,
    setPage,
    load,
    showHistory,
    setShowHistory,
    fetchUsersList,
    fetchNextpage,
    fetchPreviouspage,
    fetchSingleuser,
  } = useContext(dataContext);

  function handleNextPageReq(params) {
    setPage((prev) => prev + 1);
    fetchNextpage(search, page + 1);
  }
  function handlePreviousPageReq(params) {
    if (page == 1) {
      return;
    }
    setPage((prev) => prev - 1);

    fetchPreviouspage(search, page - 1);
  }
  const [search, setSearch] = useState("");
  const [searchErr, setSearchErr] = useState("");

  //get search history from localstorage

  useEffect(() => {
    const historyFromLocal = localStorage.getItem("searchHistory");
    setSearchHistory(historyFromLocal ? JSON.parse(historyFromLocal) : []);
  }, []);

  // store the search history in localstorage
  const [searcHistory, setSearchHistory] = useState([]);

  //search userlist 

  function handleSearch(params) {
    setSearchErr("");
    if (search === "") {
      return setSearchErr("Please Enter Username ");
    }
    setSearchHistory((prev) => [...prev, search]);
    localStorage.setItem("searchHistory", JSON.stringify(searcHistory));

    fetchUsersList(search);

    setShowHistory(false);
  }

  //search by history

  function searchByHistory() {
    setSearchErr("")
    fetchUsersList(search);
  }

  //view single user

  function handleViewReq(user) {
    fetchSingleuser(user)
  }
  
 //hello 

//hi hello 

  // handle search history visibility 
useEffect(() => {
  
  function handleSearchHistory(event) {
    if (   inputRef.current &&
      !inputRef.current.contains(event.target) &&
      historyRef.current &&
      !historyRef.current.contains(event.target)) {
      setShowHistory(false)
    }
  }

document.addEventListener("mousedown", handleSearchHistory)


  return () => {
  document.removeEventListener("mousedown" , handleSearchHistory)
  }
}, [])

const controlledList = useMemo(() =>list.map(function (users, index) {
            return (
              <li key={index + 1} onClick={()=>handleViewReq(users?.login)} className={users?.login == user?.login ? "userActive" : null}>
                <img src={users?.avatar_url} alt="" />
               <strong> {users?.login}</strong>

                <span>{users?.url}</span>
              </li>
            );
          }) , [list])

  return (
    <div className="leftbar-container">
      <div className="search-top">
        <h1>Find Github User</h1>

        <section className="input-holder">
          <input
            type="search"
            name="searchBox"
            autoComplete="off"
            placeholder="Search username"
            id=""
            onFocus={() => setShowHistory(true)}
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            ref={inputRef}
          />
          <button onClick={handleSearch}>Search</button>

          {showHistory && (
            <div className="search-history" ref={historyRef}>
              <span onClick={() => setShowHistory(false)}>X</span>
              <ul>
                {searcHistory.map(function (search, index) {
                  return (
                    <li
                      onMouseOver={() => setSearch(search)}
                      onClick={searchByHistory}
                      key={index + 1}
                    >
                      {search}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {searchErr && <p className="err">{searchErr}</p>}
      </div>
      <div className="searchResults-container">
        {list.length == 0 && search !== ""&& err == '' && <p>No Results founds</p>}
        
        <ul>
          {err.length !== 0 && <p className="err"> {err}</p>}
          {controlledList}
        </ul>

        {list.length !== 0 && (
          <div className="pagination">
            {page > 1 && (
              <span onClick={handlePreviousPageReq}>&larr; Previous</span>
            )}

            <div>Page : {page}</div>
            <span onClick={handleNextPageReq}>Next &rarr;</span>
          </div>
        )}
      </div>

      {load && (
        <div className="loader">
          <div className="circle"></div>

          <p>Please wait ..</p>
        </div>
      )}
    </div>
  );
};

export default LeftBar;
