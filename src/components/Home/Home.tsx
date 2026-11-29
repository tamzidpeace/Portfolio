import React, { memo } from "react";
import Hero from "./Hero.tsx";
import Ticker from "./Ticker.tsx";
import FeaturedApps from "./FeaturedApps.tsx";
import HomeAbout from "./HomeAbout.tsx";
import HomePosts from "./HomePosts.tsx";
import HomeCTA from "./HomeCTA.tsx";
import usePageMeta from "@/hooks/usePageMeta.ts";
import { SITE_TITLE, SITE_DESCRIPTION } from "@/data/site.ts";

const Home: React.FC = memo(() => {
  usePageMeta({
    title: SITE_TITLE,
    fullTitle: true,
    description: SITE_DESCRIPTION,
    path: "/",
  });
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
