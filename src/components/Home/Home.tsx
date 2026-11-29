import React, { memo } from "react";
import Hero from "./Hero.tsx";
import Ticker from "./Ticker.tsx";
import FeaturedApps from "./FeaturedApps.tsx";
import HomeAbout from "./HomeAbout.tsx";
import HomePosts from "./HomePosts.tsx";
import HomeCTA from "./HomeCTA.tsx";

const Home: React.FC = memo(() => {
  return (
    <>
      <Hero />
      <Ticker />
      <FeaturedApps />
      <HomeAbout />
      <HomePosts />
      <HomeCTA />
    </>
  );
});

Home.displayName = "Home";

export default Home;
