import Search from "../components/Search";
import SortRepos from "../components/SortRepos";
import ProfileInfo from "../components/ProfileInfo";
import Repos from "../components/Repos";

const HomePage = () => {
  return (
    <div classname="m-4">
            <Search/>
            <SortRepos/>
        <div className="flex flex-col lg:flex-row gap-4 justify-center items-start">
            <ProfileInfo/>
            <Repos/>
        </div>
    </div>
  )
}

export default HomePage