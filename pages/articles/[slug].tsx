import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import { ARTICLES, articleBySlug } from "../../components/articles";
import { HomepageVariant } from "../../components/prototype/HomepageVariants";
import { LANGS, type Lang } from "../../components/prototype/homepageCopy";
import { SiteHead } from "../../components/SiteHead";

// One article (ticket 26): "/fi/artikkelit/<frame words>", and in English
// and Italian "/articles/…" and "/it/articoli/…" once written in them
// (next.config.js rewrites the translated hub path here). A language the
// article is not written in has no address for it.
type Props = { id: string; lang: Lang };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: ARTICLES.flatMap((a) =>
    LANGS.flatMap((l) => {
      const t = a.text[l];
      return t ? [{ params: { slug: t.slug }, locale: l }] : [];
    }),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params, locale }) => {
  const lang = (locale ?? "en") as Lang;
  const article = articleBySlug(lang, String(params?.slug));
  return article ? { props: { id: article.id, lang } } : { notFound: true };
};

const ArticlePage: NextPage<Props> = ({ id, lang }) => {
  const article = ARTICLES.find((a) => a.id === id)!;
  return (
    <>
      <SiteHead lang={lang} path="/articles" article={article} />
      <HomepageVariant variant="B3" lang={lang} route="article" article={article} />
    </>
  );
};

export default ArticlePage;
