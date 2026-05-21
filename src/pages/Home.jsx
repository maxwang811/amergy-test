import HomeHero from '../components/HomeHero.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import BusinessCards from '../components/BusinessCards.jsx';
import RegionsSwiper from '../components/RegionsSwiper.jsx';
import HomePortfolioPreview from '../components/HomePortfolioPreview.jsx';
import TradeOrgs from '../components/TradeOrgs.jsx';
import HomeContact from '../components/HomeContact.jsx';

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <WhatWeDo />
      <BusinessCards />
      <RegionsSwiper />
      <HomePortfolioPreview />
      <TradeOrgs />
      <HomeContact />
    </main>
  );
}
