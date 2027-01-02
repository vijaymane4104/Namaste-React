import { useState, useEffect } from "react";
import { restaurantMenu } from "../utilis/mockData";
import { useParams } from "react-router";

const RestaurantMenu = () => {
  const [resMenuData, setResMenudata] = useState(null);

  useEffect(() => {
    //api call
    console.log("call 2");
    fetchRestuarantMenu();
  }, []);
  const { resid } = useParams();
  const fetchRestuarantMenu = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=19.1662566&lng=72.8525696&restaurantId=${resid}",
    );

    const responseText = await data.text();

    console.log("Response Body:", responseText);

    const jsonData = responseText ? JSON.parse(responseText) : null;

    console.log("JSON Data:", jsonData);
    setResMenudata();
  };
  const menuData = resMenuData || restaurantMenu;

  return (
    <div className="res-menu-container">
      <div className="res-menu">
        <h1>{menuData.restaurant.name}</h1>

        <h2>Menus</h2>

        {menuData.menuCategories.map((category) => (
          <div key={category.id}>
            <h3>{category.name}</h3>

            {category.subCategories.map((subCategory) => (
              <div key={subCategory.id}>
                <ul>
                  {subCategory.items.map((item) => (
                    <li key={item.id}>
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                      <p>₹{item.price}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
