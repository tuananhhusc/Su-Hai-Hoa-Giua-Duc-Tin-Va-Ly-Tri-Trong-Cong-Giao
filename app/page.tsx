import { ArticleLayout } from "@/components/ArticleLayout";
import { loadArticle } from "@/lib/articleLoader";

export default async function Page() {
  const article = await loadArticle();
  return <ArticleLayout article={article} />;
}
