import { AIData } from '../dummyData/data.js';
import { X, CircleAlert } from 'lucide-react';
import ai_innovation_02 from '../assets/ai-innovation-02.svg';
import property_search from '../assets/property-search.svg';
import exchange_conversion from '../assets/exchange-conversion.svg';
import search_remove from '../assets/search-remove.svg';
import alarm_clock from '../assets/alarm-clock schedule.svg';
import favourite_heart from '../assets/favourite heart.svg';
import AIRechart from "./AIRechart.jsx";

const AIGenerated = ({ sideBar }) => {

    return (
        <div className="flex justify-between gap-5.5">

            <div className="shadow-xs-custom stroke-1-custom border-gray-200 rounded-2xl-custom p-4-custom flex flex-col gap-3 bg-neutral-n100">
                <h1 className="flex gap-3 items-center">
                    <span><img src={ai_innovation_02} alt="" /></span>
                    <span className="flex flex-col">
                        <span className='text-neutral-n800 font-medium-custom text-xl-custom'>AI-Generated Insights</span>
                        <span className="text-sm-custom text-neutral-n600 font-regular-custom">Updates At a glance</span>
                    </span>
                </h1>

                {AIData?.map((v, i) => {
                    return (
                        <div className={` flex justify-between items-centern self-stretch gap-15.5 text-lg-custom `} key={i}>

                            <div className={`text-base-custom font-regular-custom py-5px-custom w-20 text-neutral-n800 text-center rounded-xl-custom ${v.color == "red" ? "bg-secondary-error-e100" : v.color == "yellow" ? "bg-secondary-warning-w100" : v.color == "blue" ? "bg-secondary-info-i100" : "bg-secondary-success-s100"}`}>{v.t1}</div>

                            <div className={`text-lg-custom font-regular-custom transition-all duration-500 py-5px-custom ${sideBar ? "w-150" : "w-102"}`}>{v.t2}</div>
                            <div className="flex gap-6">
                                <div className="py-5px-custom">{v.i1 == "CalendarDays" ? <img src={property_search} alt="" /> : v.i1 == "RefreshCw" ? <img src={exchange_conversion} alt="" /> : v.i1 == "ZoomIn" ? <img src={search_remove} alt="" /> : v.i1 == "AlarmClock" ? <img src={alarm_clock} alt="" /> : <img src={favourite_heart} alt="" />}</div>
                                <div className="py-5px-custom"><X size={20} className="text-neutral-n800" /></div>
                            </div>
                        </div>
                    )
                })}
                <div className="text-sm-custom flex gap-2 text-primary-p400"><CircleAlert size={18} /><span className="underline font-regular-custom">View More</span></div>
            </div>

            <div className="shadow-xs-custom stroke-1-custom border-gray-200 rounded-2xl-custom p-4-custom flex-1 bg-neutral-n100">
                <AIRechart />
            </div>
        </div>
    );
};
export default AIGenerated;
