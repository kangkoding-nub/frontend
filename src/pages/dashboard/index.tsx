import {useAuthContext} from "@/common/hooks/useAuthContext";
import Landing from "@/pages/dashboard/landing";
import Administrator from "@/pages/dashboard/administrator";

const Dashboard = () => {
    const { isLogged } = useAuthContext()
    if (!isLogged) {
        return <Landing/>
    } else {
        return <Administrator/>
    }
}
export default Dashboard;