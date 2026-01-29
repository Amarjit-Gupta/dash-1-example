import AIGenerated from "../Components/AIGenerated";
import KPICard from "../Components/KPICard";
import LeadAnalysis from "../Components/LeadAnalysis";
import UserInfo from "../Components/UserInfo";

const RealtimeOverview = ({ sideBar }) => {
    return (
        <div className="pl-6-custom pr-7-custom py-7-custom">
            <UserInfo />
            <KPICard />
            <AIGenerated sideBar={sideBar} />
            <LeadAnalysis sideBar={sideBar} />
        </div>
    )
}
export default RealtimeOverview;