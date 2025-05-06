import React from "react";
import SearchIcon from "../icons/SearchIcon";

export default function Search() {
  return (
    <div className='em-search'>
      <SearchIcon />

      <input placeholder='Что Вы ищите?' className='em-search__input' />
    </div>
  );
}
