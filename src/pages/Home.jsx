import HomeHero from '../components/HomeHero.jsx';
import KineticPotential from '../components/KineticPotential.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import BusinessCards from '../components/BusinessCards.jsx';
import HomeContact from '../components/HomeContact.jsx';

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <KineticPotential />
      <WhatWeDo />
      <BusinessCards />
      <HomeContact />
    </main>
  );
}
