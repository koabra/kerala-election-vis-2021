import ConstituencyAnalysis from '@/components/ConstituencyAnalysis';
import candidateData from '@/data/constituency_data.json';
import detailedData from '@/data/detailed_constituency_data.json';

export default function ConstituencyAnalysisPage() {
  return (
    <main>
      <ConstituencyAnalysis candidateData={candidateData} detailedData={detailedData} />
    </main>
  );
}
