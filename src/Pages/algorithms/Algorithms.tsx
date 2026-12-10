import { useEffect, useState, Suspense, lazy } from "react";
const CodeWindow = lazy(() => import("../../codeVisualizer/CodeWindow"));
import DocParser from "../../codeVisualizer/sideComponents/parsers/DocParser";
import { useParams, useSearchParams } from "react-router-dom";
import { loadAlgoCategory, type AlgoCategoryData, type AlgoSubTopicData } from "./data/algoLoader";
import SEO from "../../components/SEO";

const Algorithms = () => {
  const { subTopic, topic } = useParams();
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<AlgoCategoryData | AlgoSubTopicData | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const activeView = searchParams.get("openCode") === "true" ? "visualizer" : "docs";

  useEffect(() => {
    let cancelled = false;
    if (!topic) {
      setData(undefined);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setData(undefined);

    loadAlgoCategory(topic)
      .then((topicData) => {
        if (cancelled) return;
        if (!topicData) {
          setData(undefined);
          return;
        }
        if (!subTopic) {
          setData(topicData);
        } else {
          const subTopicPath = `/algorithms/${topic}/${subTopic}`;
          const subTopicData = topicData.items?.find((item) => item.href === subTopicPath);
          setData(subTopicData as AlgoSubTopicData | undefined);
        }
      })
      .catch(() => {
        if (!cancelled) setData(undefined);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subTopic, topic]);

  const getCodeObject = () => {
    let codes: Record<string, string> = {};

    if (data) {
      if ("codes" in data && data.codes) {
        codes = { ...data.codes };
      }
    }

    if (Object.keys(codes).length === 0) {
      return {
        "c++": `#include <iostream>

using namespace std;
int main() {
  cout<<"Hello World"<<endl;
  return 0;
}`,
      };
    }

    return codes;
  };

  const pageTitle = data && "name" in data ? data.name : subTopic || topic || "Algorithm";
  const pageDescription =
    data && "desc" in data
      ? (data as any).desc
      : "Interactive algorithm visualizer and documentation.";
  const currentUrl = `https://algovisuals-na1c.onrender.com/algorithms/${topic}${subTopic ? `/${subTopic}` : ""}`;

  // Breadcrumb schema
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://algovisuals-na1c.onrender.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Algorithms",
        item: "https://algovisuals-na1c.onrender.com/algorithms",
      },
      ...(topic
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: topic.replace(/[-_]/g, " "),
              item: `https://algovisuals-na1c.onrender.com/algorithms/${topic}`,
            },
          ]
        : []),
      ...(subTopic
        ? [
            {
              "@type": "ListItem",
              position: 4,
              name: subTopic.replace(/[-_]/g, " "),
              item: currentUrl,
            },
          ]
        : []),
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: currentUrl,
    image: "https://algovisuals-na1c.onrender.com/og-image.png",
    author: {
      "@type": "Person",
      name: "Koushik",
    },
    publisher: {
      "@type": "Organization",
      name: "AlgoVisuals",
      logo: {
        "@type": "ImageObject",
        url: "https://algovisuals-na1c.onrender.com/icon.png",
      },
    },
    datePublished: "2024-01-01T00:00:00Z",
    dateModified: new Date().toISOString().split("T")[0] + "T00:00:00Z",
  };

  return (
    <div
      className={`relative min-w-0 max-w-full flex flex-col bg-bg ${
        activeView === "visualizer" ? "h-[calc(100vh-64px)] max-h-[calc(100vh-64px)]" : "flex-1"
      }`}
    >
      <SEO
        title={pageTitle as string}
        description={pageDescription}
        canonical={currentUrl}
        ogType="article"
        jsonLd={[breadcrumbList, articleSchema]}
      />

      {!topic && (
        <div className="w-full h-full flex items-center justify-center text-muted font-mono p-6">
          <p>Please select a topic from the sidebar.</p>
        </div>
      )}

      {topic && isLoading && (
        <div className="w-full h-full flex items-center justify-center text-muted font-mono p-6">
          <p>Loading topic...</p>
        </div>
      )}

      {topic && !subTopic && data && (
        <div className="w-full flex-1">
          <DocParser data={data} />
        </div>
      )}

      {topic && subTopic && data && (
        <div
          className={`w-full flex flex-col relative ${
            activeView === "visualizer" ? "h-full min-h-0" : "flex-1"
          }`}
        >
          {/* View Content */}
          <div
            className={`flex-1 w-full ${
              activeView === "visualizer" ? "h-full overflow-hidden min-h-0" : ""
            }`}
          >
            <div className={`w-full ${activeView === "docs" ? "block" : "hidden"}`}>
              <DocParser data={data} />
            </div>
            <div className={`w-full h-full ${activeView === "visualizer" ? "block" : "hidden"}`}>
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center text-muted">
                    Loading Editor...
                  </div>
                }
              >
                <CodeWindow codeObject={getCodeObject()} />
              </Suspense>
            </div>
          </div>
        </div>
      )}

      {topic && !data && (
        <div className="w-full h-full flex flex-col items-center justify-center text-muted font-mono p-6">
          <p>Topic or Algorithm not found.</p>
        </div>
      )}
    </div>
  );
};

export default Algorithms;
