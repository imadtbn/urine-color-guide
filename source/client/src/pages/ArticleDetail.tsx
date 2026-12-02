/** Design system reminder — Calm Laboratory article pages prioritize calm, evidence-conscious reading and visible safety context. */
import { useEffect } from "react";
import { AlertTriangle, ArrowLeft, BookOpenCheck, CheckCircle2, Clock3 } from "lucide-react";
import { useLocation } from "wouter";
import { AdUnit } from "@/components/AdUnit";
import { ArticleCard } from "@/components/ArticleCard";
import { PageFrame } from "@/components/SiteShell";
import { articles, text } from "@/content/site";
import { useLanguage } from "@/contexts/LanguageContext";
import NotFound from "@/pages/NotFound";

export default function ArticleDetail() {
  const [location] = useLocation();
  // Wouter's route-param type parser treats the ".html" suffix as part of the
  // parameter name. Parse the pathname instead so both canonical and legacy
  // article URLs remain supported without weakening TypeScript checks.
  const articleSlug = location.match(/^\/articles\/([^/]+?)(?:\.html)?\/?$/)?.[1];
  const article = articles.find((item) => item.slug === articleSlug);
  const { language } = useLanguage();
  const isAr = language === "ar";
  useEffect(() => { if (article) document.title = `${text(article.title, language)} | Urine Color Guide`; }, [article, language]);
  if (!article) return <NotFound />;
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  return <PageFrame>
    <article className="article-detail">
      <div className="shell">
        <a href={`${import.meta.env.BASE_URL}articles.html`} className="back-link"><ArrowLeft size={16} /> {isAr ? "العودة إلى المقالات" : "All articles"}</a>
        <div className="article-detail-head">
          <div>
            <div className="article-meta"><span>{text(article.category, language)}</span><span><Clock3 size={13} /> {text(article.readingTime, language)}</span></div>
            <h1>{text(article.title, language)}</h1>
            <p>{text(article.description, language)}</p>
          </div>
          <div className="article-read-label"><BookOpenCheck size={23} /><span>{isAr ? "قراءة تثقيفية" : "Educational reading"}</span></div>
        </div>
      </div>
      <div className="shell article-feature-image"><img src={article.image} alt="" loading="eager" fetchPriority="high" decoding="async" /></div>
      <AdUnit variant="top" />
      <div className="shell article-content-layout">
        <div className="article-copy">
          {article.body.map((paragraph, index) => <p key={index}>{text(paragraph, language)}</p>)}
          <section className="observe-panel">
            <p className="panel-kicker">{isAr ? "ما يمكنك ملاحظته" : "What you may notice"}</p>
            <h2>{isAr ? "ضع الإشارة في سياقها." : "Put the signal in context."}</h2>
            <ul>{article.observe.map((item) => <li key={text(item, language)}><CheckCircle2 size={18} />{text(item, language)}</li>)}</ul>
          </section>
          <section className="care-panel">
            <AlertTriangle size={22} aria-hidden="true" /><div><p className="panel-kicker">{isAr ? "متى تطلب الرعاية" : "When to seek care"}</p><p>{text(article.care, language)}</p></div>
          </section>
          <section className="observe-panel references-panel" aria-labelledby="article-references-title">
            <p className="panel-kicker">{isAr ? "المراجع الطبية" : "Medical references"}</p>
            <h2 id="article-references-title">{isAr ? "مصادر موثوقة لمزيد من القراءة" : "Trusted sources for further reading"}</h2>
            <ul>{article.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noopener noreferrer">{text(reference.title, language)}</a></li>)}</ul>
            <p>{isAr ? "تم التحقق من المصادر بتاريخ 2 ديسمبر 2026. هذا تدقيق تحريري للمراجع وليس مراجعة طبية من مختص." : "Sources checked: 2 December 2026. This is an editorial source check, not a medical peer review."}</p>
            <p>{isAr ? "المراجع للتثقيف العام، ولا تغني عن التقييم الطبي الفردي." : "These references are for general education and do not replace individual medical assessment."}</p>
          </section>
          <p className="article-disclaimer">{isAr ? "المعلومات هنا للتثقيف العام ولا تغني عن تقييم مختص. إذا كانت الأعراض شديدة أو متفاقمة، تواصل مع خدمة طبية عاجلة." : "This information is for general education and does not replace professional assessment. If symptoms are severe or worsening, contact urgent medical services."}</p>
        </div>
        <aside className="article-aside">
          <span className="aside-label">{isAr ? "تذكر" : "Keep in mind"}</span>
          <p>{isAr ? "لون البول أداة ملاحظة، وليس نتيجة اختبار. الأعراض والسياق والفحوص تكمل الصورة." : "Urine color is an observation, not a test result. Symptoms, context, and testing complete the picture."}</p>
          <a href="https://www.mayoclinic.org/diseases-conditions/urine-color/symptoms-causes/syc-20367333" target="_blank" rel="noreferrer">{isAr ? "راجع المصدر الطبي" : "Read a medical source"}</a>
        </aside>
      </div>
    </article>
    <AdUnit variant="bottom" />
    <section className="related-section"><div className="shell"><p className="eyebrow">{isAr ? "قراءة ذات صلة" : "Related reading"}</p><h2>{isAr ? "تابع من الإشارة إلى السياق." : "Move from a signal to its context."}</h2><div className="related-grid">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>
  </PageFrame>;
}
