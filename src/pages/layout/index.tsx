import { memo } from 'react';
import { Outlet } from 'react-router-dom';
import Headers from '../../components/headers';

const MainLayout = () => {
  return (
    <div className="MainLayout">
        <Headers/>
      <main>
        <Outlet/>
      </main>
    </div>
  );
};

export default memo(MainLayout);
