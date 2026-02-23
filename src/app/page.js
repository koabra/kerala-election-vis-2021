import Dashboard from '@/components/Dashboard';
import winnersData from '@/data/winners.json';
import performanceData from '@/data/party_performance.json';

export default function Home() {
  return (
    <main>
      <Dashboard winners={winnersData} partyPerformance={performanceData} />
    </main>
  );
}
