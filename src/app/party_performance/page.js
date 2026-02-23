import PartyPerformance from '@/components/PartyPerformance';
import performanceData from '@/data/party_performance.json';
import candidateData from '@/data/constituency_data.json';

export default function PartyPerformancePage() {
  return (
    <main>
      <PartyPerformance partyData={performanceData} candidateData={candidateData} />
    </main>
  );
}
