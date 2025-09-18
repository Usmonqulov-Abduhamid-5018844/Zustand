import { memo } from 'react';
import { useUsers, type IUsers } from '../../lib/usersSlike';
import { useNavigate } from 'react-router-dom';

const Users = () => {
    const navigate = useNavigate()
    const {data, removeUsers, setEditingUser} = useUsers()
    
  return (
    <div className="container mx-auto flex">
      <div className='flex w-full gap-6 mt-20 flex-wrap'>
    {data?.map((item: IUsers)=> (
        <div key={item.id} className='flex flex-col gap-4 p-3 border-1 shadow-2xl border-gray-300 rounded-2xl w-[300px] overflow-hidden'>
            <span title={item.full_name} className='line-clamp-1'>{item.full_name}</span>
            <span title={item.phone} className='line-clamp-1'>{item.phone}</span>
            <span title={item.email} className='line-clamp-1'>{item.email}</span>
            <span title={item.password} className='line-clamp-1'>{item.password}</span>
            <div className='flex gap-6 justify-center border-t-2 pt-3 border-gray-200'>
                <button onClick={()=> removeUsers(item.id)} className='border-2 border-gray-200 rounded-[6px] p-1 px-3 hover:text-white font-bold hover:bg-red-500'>Delete</button>
                <button onClick={()=> {setEditingUser(item), navigate("/")}} className='border-2 border-gray-200 rounded-[6px] p-1 px-3 hover:text-white font-bold hover:bg-emerald-500'>Update</button>
            </div>
        </div>
    ))}
      </div>
    </div>
  );
};

export default memo(Users);