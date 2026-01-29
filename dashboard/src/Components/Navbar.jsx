import {Search,ChevronDown} from "lucide-react";
import Ellipse from '../assets/Ellipse 11.png';
import notification_03 from '../assets/notification-03.svg';
import help_circle from '../assets/help-circle.svg';

const Navbar = () => {
    return (
        <nav className="bg-neutral-n100 h-15 border-b-2 border-gray-200 sticky top-0">
            <div className="h-15 flex justify-between items-center px-5-custom">
                <span className=" w-25 text-3xl-custom font-semibold-custom">Dashboard</span>
                <div className="h-10 w-80 stroke-1-custom border-neutral-n400 flex items-center gap-2 px-2-custom rounded-xl-custom">
                    <Search className="text-neutral-n600" size={20} />
                    <input type="search" className="text-base-custom h-full w-full rounded-base outline-0 font-regular-custom" placeholder="Search Campaigns, Keywords, Pages..." /></div>
                <div className=" flex justify-between gap-4 items-center">
                    <div className="border px-3-custom py-1-custom bg-primary-p500 text-neutral-n100 text-20-custom flex justify-between gap-3 items-center rounded-xl-custom font-semibold-custom"><span>Create</span>  <span>|</span> <span><ChevronDown size={20} className="h-4" /></span></div>
                    <div className=""><img src={notification_03} alt="" /></div>
                    <div className=""><img src={help_circle} alt="" /></div>
                    <div className=" rounded-full-custom h-9 w-9"><img src={Ellipse} alt="user" className="rounded-full-custom h-full w-full" /></div>
                </div>
            </div>
        </nav>
    );
};
export default Navbar;