import type { NextPage } from "next";
import { useRouter } from "next/router";
import { HomepageVariant } from "../../components/prototype/HomepageVariants";
import type { Lang } from "../../components/prototype/homepageCopy";
import { SiteHead } from "../../components/SiteHead";

// The articles hub (ticket 26, owner 2026-11-26): "/articles",
// "/fi/artikkelit" and "/it/articoli", the last two rewritten here by
// next.config.js.
const Articles: NextPage = () => {
  const lang = (useRouter().locale ?? "en") as Lang;
  return (
    <>
      <SiteHead lang={lang} path="/articles" />
      <HomepageVariant variant="B3" lang={lang} route="articles" />
    </>
  );
};

export default Articles;
