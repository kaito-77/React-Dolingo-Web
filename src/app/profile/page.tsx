import ProfileTopSection from "@/compoments/ProfileTopSection";
import { ProfileStatsSection, ProfileFriendsSection, ProfileTopBar } from "@/compoments/ProfileSections";
import LeftBar from "@/compoments/LeftBar";
import BottomBar from "@/compoments/BottomBar";

const Profile = () => {
    return (
        <div className="bg-white text-black font-sans">
            <ProfileTopBar />
            <LeftBar selectedTab={"Profile"} />
            <div className="flex justify-center gap-3 pt-14 md:ml-24 lg:ml-64 lg:gap-12">
                <div className="flex w-full max-w-4xl flex-col gap-5 p-5">
                    <ProfileTopSection />
                    <ProfileStatsSection />
                    <ProfileFriendsSection />
                </div>
            </div>
            <div className="pt-[90px]"></div>
            <BottomBar selectedTab="Profile" />
        </div>
    )
}

export default Profile