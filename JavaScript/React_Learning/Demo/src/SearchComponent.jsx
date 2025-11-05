import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
const dataList = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Cherry" },
  { id: 4, name: "Date" },
  { id: 5, name: "Elderberry" },
];

function SearchComponent() {
  console.log("rendered");
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState(dataList);

  const filterFunction = (query) => {
    console.log(query);
    if (query === "") {
      setFilteredData(dataList);
    } else {
      const searchText = query.toLowerCase();
      const filtered = dataList.filter((item) =>
        item.name.toLowerCase().includes(searchText)
      );
      setFilteredData(filtered);
    }
  };
  function debounce(fn, delay) {
    return function () {
      setTimeout(() => {
        fn(query);
      }, delay);
    };
  }
  useEffect(() => {
    debounce(filterFunction, 3000);
  }, [query]);
  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filteredData.map((item) => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
    </div>
  );
}

export default SearchComponent;
