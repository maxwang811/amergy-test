import HeroSplit from '../components/HeroSplit.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import HomeContactSection from '../components/HomeContactSection.jsx';

export default function Home() {
  return (
    <main className="home-page">
      <HeroSplit />
      <WhatWeDo />
      <HomeContactSection />
    </main>
  );
}
