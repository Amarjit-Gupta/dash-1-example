const UserInfo = () => {
    return(
        <div className="shadow-sm-custom flex justify-between items-center p-6-custom rounded-2xl-custom bg-linear-to-br from-secondary-info-i200 to-secondary-info-i400">
            <div className="">
                <p className="font-semibold-custom text-2xl-custom">Hi, John Snow 👋</p>
                <p className="font-regular-custom text-lg-custom">Here is your performance summary for the last 24 hours</p>
            </div>
            <div className="h-10 w-50 px-1 rounded-xl-custom stroke-1-custom border-primary-p400 bg-neutral-n100"><input type="date" className="h-full w-full outline-0" /></div>
        </div>
    );
};
export default UserInfo;