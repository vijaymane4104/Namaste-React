import RestaurantCard from "../components/RestaurantCard";
import resList from "../utilis/mockData";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";

const Body = () => {
  const [listRes, setlistRes] = useState([]);
  const [filterdelistRes, setfilterdelistRes] = useState([]);
  const [searchText, setsearchText] = useState("");
  useEffect(() => {
    console.log("call 1");
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.1630&lng=72.8393&collection=83633&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null",
    );
    const json = await data.json();
    console.log(json.data);
    setlistRes(json.data.cards.slice(3));
    setfilterdelistRes(json.data.cards.slice(3));
  };

  return listRes.length == 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setsearchText(e.target.value);
            }}
          ></input>
          <button
            onClick={() => {
              //Filters the restaurant card and update the UI
              //searchText
              const filteredRes = listRes.filter((res) =>
                res.card.card.info.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase()),
              );
              setfilterdelistRes(filteredRes);
            }}
          >
            Search
          </button>
        </div>
        <div className="filter-btn">
          <button
            onClick={() => {
              console.log(listRes);
              const filteredList = listRes.filter(
                (res) => res.card.card.info.avgRating > 4.2,
              );
              setfilterdelistRes(filteredList);
            }}
          >
            filter Top Restaurant
          </button>
        </div>
      </div>
      <div className="res-container">
        {filterdelistRes.map((restaurant) => (
          <Link
            to={"/restaurant/" + restaurant.card.card.info.id}
            key={restaurant.card.card.info.id}
          >
            <RestaurantCard resData={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
