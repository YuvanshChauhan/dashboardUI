import DashboardHeader from '../components/dashboard/DashboardHeader';
import StatsRow from '../components/dashboard/StatsRow';
import MiddleStats from '../components/dashboard/MiddleStats';
import BottomSection from '../components/dashboard/BottomSection';

export default function Dashboard() {
    return (
        <div className="space-y-6">
            <DashboardHeader />
            <StatsRow />
            <MiddleStats />
            <BottomSection />
        </div>
    )
}
