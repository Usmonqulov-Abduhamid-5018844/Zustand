import { memo } from 'react';
import { NavLink } from 'react-router-dom';

const Headers = () => {
  return (
    <div className='w-full bg-gray-100 '>
        <div className="container flex  mx-auto justify-center gap-15 py-3">
      <NavLink end={true} to={"/"} className={({isActive})=> `px-3 p-1 rounded-[8px] ${isActive ? "bg-gray-200": ""}`}>
        <span className='text-2xl font-bold'>Home</span>
      </NavLink>
      <NavLink end={true} to={"/users"} className={({isActive})=> `px-3 p-1 rounded-[8px] ${isActive ? "bg-gray-200": ""}`}>
        <span className='text-2xl font-bold'>Users</span>
      </NavLink>
    </div>
    </div>
  );
};

export default memo(Headers);