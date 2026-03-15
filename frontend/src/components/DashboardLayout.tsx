import { Outlet } from 'react-router-dom';
import AppSidebar from './AppSidebar';
import Navbar from './Navbar';
import bgPulse from '@/assets/bg-pulse.png';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen w-full bg-background relative">
      {/* Theme-adaptive background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={bgPulse}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07] dark-bg-img"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Navbar />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
