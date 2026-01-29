import { data } from '../dummyData/data.js';
const KPICard = () => {

    return (
        <div className=" my-6-custom grid grid-cols-5 gap-6">
            {data?.map((v, i) => {
                return (
                    <div className="shadow-xs-custom p-4-custom rounded-xl-custom stroke-1-custom border-gray-200 bg-neutral-n100" key={i}>
                        <div className="flex justify-between">
                            <div className="text-neutral-n600 font-regular-custom text-lg-custom">{v.title}</div>
                            <div className=""><img src={v.chart} alt="chart" /></div>
                        </div>
                        <div className=" flex gap-2">
                            <div className="font-medium-custom text-neutral-n800 text-xl-custom">{v.t1}</div>
                            <div className={`font-regular-custom text-sm-custom flex items-center ${(v.t2).includes("+")?"text-secondary-success-s400":"text-secondary-error-e400"}`}>{v.t2}</div>
                        </div>
                    </div>
                )
            })}
        </div>
    );
};
export default KPICard;