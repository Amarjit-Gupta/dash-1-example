import { ChevronDown, CircleAlert } from 'lucide-react';
import person_competitor2 from '../assets/person competitor2.svg';
import element_1 from '../assets/elements1.svg';
import user_add_01 from '../assets/user-add--01.svg';
import view_eye from '../assets/view-eye.svg';
import tap_03 from '../assets/tap-03.svg';
import instagram_1 from '../assets/instagram 1.svg';
import linkedin_1 from '../assets/linkedin 1.png';
import youtube_1 from '../assets/youtube 1.svg';
import pinteres_1 from '../assets/pinterest 1.svg';
import facebook_1 from '../assets/facebook 1.svg';
import whatsapp_1 from '../assets/whatsapp 1.svg';
import { socialMedia } from '../dummyData/data.js';
import SliderComponent from "./SliderComponent.jsx";
import CircularProgress from './CircularProgress.jsx';

const LeadAnalysis = ({ sideBar }) => {

    const total = 785;   // 100%
    const value1 = 347;
    const value2 = 237;
    const value3 = 101;
    const value4 = 50;
    const value5 = 50;

    const percent_1 = (value1 / total) * 100;
    const percent_2 = (value2 / total) * 100;
    const percent_3 = (value3 / total) * 100;
    const percent_4 = (value4 / total) * 100;
    const percent_5 = (value5 / total) * 100;

    // dummy data
    let instagram = socialMedia.instagram;
    let linkdin = socialMedia.linkdin;
    let youtube = socialMedia.youtube;
    let facebook = socialMedia.facebook;
    let pinterest = socialMedia.pinterest;
    let whatsApp = socialMedia.whatsApp;

    // console.log(instagram);
    // console.log(linkdin);
    // console.log(youtube);
    // console.log(facebook);
    // console.log(pinterest);
    // console.log(whatsApp);

    return (
        <div className="flex justify-between mt-6-custom gap-5">
            <div className="stroke-1-custom border-gray-200 rounded-2xl-custom p-4 bg-neutral-n100 shadow-xs-custom">
                <div className=" flex justify-between gap-33 items-center ">
                    <div className="flex justify-between items-center gap-3 ">
                        <div><img src={person_competitor2} alt="" /></div>
                        <div>
                            <span className="text-xl-custom font-medium-custom">Lead Analysis</span>
                        </div>
                    </div>
                    <div className="stroke-1-custom border-primary-p600 flex gap-3 h-8 text-xs py-1-custom px-2-custom rounded-xl-custom">
                        <button className="text-base-custom flex px-2-custom justify-center items-center gap-12 font-regular-custom">Segment <ChevronDown size={16} className="text-neutral-n600" /></button>
                    </div>
                </div>

                <div className=" flex flex-col gap-1.5 mt-3">
                    <div className=" flex justify-between items-center">
                        <div className="text-lg-custom font-regular-custom w-35 py-1-custom">Total</div>
                        <div className=" w-50 h-1.5 bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-secondary-warning-w400 rounded-base transition-all duration-500" style={{ width: `100%` }} ></div>
                        </div>
                        <div className="font-medium-custom text-xl-custom w-12.5 text-right text-primary-p400 font-medium">{total}</div>
                    </div>

                    <div className=" flex justify-between  items-center">
                        <div className="text-lg-custom font-regular-custom w-35 py-1-custom">Personal Care</div>
                        <div className=" w-50 h-1.5 bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-secondary-forecast_ai-f400 rounded-base transition-all duration-500" style={{ width: `${percent_1}%` }} ></div>
                        </div>
                        <div className="text-lg-custom w-12.5 text-right">{value1}</div>
                    </div>

                    <div className=" flex justify-between  items-center">
                        <div className="text-lg-custom font-regular-custom w-35 py-1-custom">Nutraceuticals</div>
                        <div className=" w-50 h-1.5 bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-graph-green-seafoam-green400 rounded-base transition-all duration-500" style={{ width: `${percent_2}%` }} ></div>
                        </div>
                        <div className="text-lg-custom w-12.5 text-right py-1-custom">{value2}</div>
                    </div>

                    <div className=" flex justify-between  items-center">
                        <div className="text-lg-custom font-regular-custom w-35 py-1-custom">Pharmaceuticals</div>
                        <div className=" w-50 h-1.5 bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-graph-Blue-Sky-blue400 rounded-base transition-all duration-500" style={{ width: `${percent_3}%` }} ></div>
                        </div>
                        <div className="text-lg-custom w-12.5  text-right py-1-custom">{value3}</div>
                    </div>

                    <div className=" flex justify-between  items-center">
                        <div className="text-lg-custom font-regular-custom w-35">Engineering</div>
                        <div className=" w-50 h-1.5  bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-graph-Aqua-Mint-aqua400 rounded-base transition-all duration-500" style={{ width: `${percent_4}%` }} ></div>
                        </div>
                        <div className="text-lg-custom w-12.5 text-right">{value4}</div>
                    </div>

                    <div className=" flex justify-between  items-center">
                        <div className="text-lg-custom font-regular-custom w-35 py-1-custom">Others</div>
                        <div className=" w-50 h-1.5  bg-neutral-n300 rounded-base">
                            <div className="h-1.5 bg-graph-Yellow-Cream-yellow400 rounded-base transition-all duration-500" style={{ width: `${percent_5}%` }} ></div>
                        </div>
                        <div className="text-lg-custom w-12.5 text-right py-1-custom">{value5}</div>
                    </div>
                </div>

                <div className=" flex justify-end mt-2.5">
                    <div className="bg-primary-p100 text-primary-p500 font-medium-custom px-2-custom py-1-custom rounded-xl-custom text-base-custom">Detailed</div>
                </div>
            </div>

            <div className="shadow-xs-custom stroke-1-custom border-gray-200 rounded-2xl-custom p-4-custom flex-1 bg-neutral-n100">
                <div className=" flex justify-between items-center">
                    <div className=" flex gap-2 font-medium-custom text-xl-custom">
                        <span><img src={element_1} alt="" /></span> <span>Content & Social Media Overview</span></div>
                    <div className="flex gap-2 px-2-custom py-1-custom items-center stroke-1-custom border-primary-p500 rounded-lg-custom font-medium-custom text-base-custom">
                        <button>Day</button><ChevronDown size={16} className="text-neutral-n800 mt-1-custom" />
                    </div>
                </div>

                <div className=" grid grid-cols-2 gap-3 mt-3 flex-1">
                    <div className="stroke-1-custom p-2-custom rounded-xl-custom border-gray-200 flex justify-between bg-neutral-n200">
                        <div className=" py-1-custom  flex flex-col gap-2 w-6">
                            <div className=" h-4.5 flex justify-center items-center"></div>
                            <div className=" h-5 flex justify-center items-center"><img src={user_add_01} alt="" className="h-full w-full" /></div>
                            <div className=" h-5 flex justify-center items-center"><img src={view_eye} alt="" className="h-full w-full" /></div>
                            <div className=" h-5 flex justify-center items-center"><img src={tap_03} alt="" className="h-full w-full" /></div>
                        </div>

                        <div className={` flex transition-all duration-500 ${sideBar ? "gap-8" : "gap-5"}`}>
                            {/* instagram */}
                            <div>
                                {instagram?.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className=" py-1-custom"><img src={instagram_1} alt="" className="h-4 w-4  block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* linkdin */}
                            <div>
                                {linkdin?.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className=" py-1-custom"><img src={linkedin_1} alt="" className="h-4 w-4 block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}k</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* youtube */}
                            <div>
                                {youtube?.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className=" py-1-custom"><img src={youtube_1} alt="" className="h-4 w-4 block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}k</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* facebook */}
                            <div>
                                {facebook?.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className=" py-1-custom"><img src={facebook_1} alt="" className="h-4 w-4 block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}k</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* pinterest */}
                            <div>
                                {pinterest?.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className="py-1-custom"><img src={pinteres_1} alt="" className="h-4 w-4 block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}k</div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* whatsApp */}
                            <div className=" -red-500">
                                {whatsApp.map((insta, i) => {
                                    return (
                                        <div className=" text-xs flex flex-col gap-1" key={i}>
                                            <div className=" py-1-custom"><img src={whatsapp_1} alt="" className="h-4 w-4  block m-auto" /> </div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a1}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a2}k</div>
                                            <div className="text-sm-custom font-regular-custom py-1-custom">{insta.a3}k</div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="stroke-1-custom border-gray-200 p-2 rounded-xl-custom flex-1 bg-neutral-n200">
                        <h1 className='text-neutral-n800 font-semibold-custom text-base-custom'>Monthly Target</h1>
                        {/* circle */}
                        <div className="flex justify-around">
                            <CircularProgress percent={57} label="Followers" />
                            <CircularProgress percent={25} label="Clicks" />
                            <CircularProgress percent={87} label="Impressions" />
                        </div>
                    </div>
                </div>

                {/* slider */}
                <div className=" h-19 my-4-custom flex justify-between items-center">
                    <div className="text-neutral-n800 font-semibold-custom text-base-custom">
                        Top Creatives
                    </div>
                    <div>
                        <SliderComponent sideBar={sideBar} />
                    </div>
                </div>

                <div className="text-xs flex gap-2 text-primary-p400"><CircleAlert size={18} /><span className="underline font-regular-custom text-sm-custom">View More</span></div>
            </div>
        </div>
    );
};
export default LeadAnalysis;
