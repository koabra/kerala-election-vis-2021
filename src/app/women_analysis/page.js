import WomenAnalysis from '@/components/WomenAnalysis';
import womenData from '@/data/women_data.json';
import candidateData from '@/data/constituency_data.json';

export default function WomenAnalysisPage() {
  return (
    <main>
      <WomenAnalysis womenData={womenData} candidateData={candidateData} />
    </main>
  );
}
