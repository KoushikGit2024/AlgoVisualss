import { Suspense, lazy, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Code2, Sparkles } from "lucide-react";
import PLATFORMDATA from "./data/PlatformData";
import SEO from "../../components/SEO";

const CodeWindow = lazy(() => import("../../codeVisualizer/CodeWindow"));

const buildStarterCode = (platformName: string, problemName: string) => `#include <iostream>
#include <vector>
using namespace std;

// ${platformName} — ${problemName}
int main() {
    vector<int> arr = {2, 7, 11, 15};
    int target = 9;
    for (int i = 0; i < (int)arr.size(); i++) {
        for (int j = i + 1; j < (int)arr.size(); j++) {
            if (arr[i] + arr[j] == target) {
                cout << i << " " << j << endl;
                return 0;
            }
        }
    }
    return 0;
}
`;

const Visualizer = () => {
  const { platform, qid } = useParams();

  const matchedPlatform = useMemo(() => {
    if (!platform) return undefined;
    const normalized = platform.toLowerCase();
    return PLATFORMDATA.find(
      (p) =>
        p.name.toLowerCase() === normalized || p.href.toLowerCase() === `/visualizer/${normalized}`,
    );
  }, [platform]);

  const matchedProblem = useMemo(() => {
    if (!matchedPlatform || !qid) return undefined;
    const targetHref = `/visualizer/${platform?.toLowerCase()}/${qid.toLowerCase()}`;
    return matchedPlatform.items?.find((item) => item.href.toLowerCase() === targetHref);
  }, [matchedPlatform, platform, qid]);

  const platformTitle = matchedPlatform?.name ?? (platform ? platform.toUpperCase() : "Visualizer");
  const problemTitle = matchedProblem?.name ?? (qid ? `Problem #${qid}` : undefined);

  if (qid) {
    const starterCode = buildStarterCode(platformTitle, problemTitle ?? `Problem #${qid}`);
    return (
      <div className="w-full h-full min-h-0 overflow-hidden flex flex-col">
        <SEO
          title={`${problemTitle} · ${platformTitle}`}
          description={`Step-by-step C++ visualization sandbox for ${platformTitle} ${problemTitle}.`}
          canonical={`https://algovisuals-na1c.onrender.com/visualizer/${platform}/${qid}`}
          noindex={!matchedPlatform}
        />
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-muted">
              Loading Visualizer...
            </div>
          }
        >
          <CodeWindow
            codeObject={{
              "c++": starterCode,
            }}
          />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-0 overflow-y-auto styled-scrollbar bg-bg text-text">
      <SEO
        title={`${platformTitle} Visualizer`}
        description={`Select a ${platformTitle} problem to trace and visualize step-by-step in C++.`}
        canonical={`https://algovisuals-na1c.onrender.com/visualizer/${platform ?? ""}`}
        noindex={!matchedPlatform}
      />
      <div className="max-w-5xl mx-auto px-5 py-10">
        <Link
          to="/visualizer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-accent transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          All Platforms
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border mb-8">
          <div className="flex items-center gap-4">
            {matchedPlatform?.icon && (
              <div
                className="w-10 h-10 flex items-center justify-center shrink-0 [&>svg]:w-8 [&>svg]:h-8"
                style={{ color: matchedPlatform.color }}
              >
                {matchedPlatform.icon}
              </div>
            )}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{platformTitle}</h1>
              <p className="text-sm text-muted mt-1">
                {matchedPlatform?.desc ??
                  "Choose a starter problem below or jump straight into the C++ interactive editor."}
              </p>
            </div>
          </div>

          <Link
            to="/editor"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/15 border border-accent/40 text-accent text-xs font-mono font-semibold hover:bg-accent/25 transition-colors shrink-0 self-start sm:self-center"
          >
            <Code2 size={15} />
            Open Blank Editor
          </Link>
        </div>

        {matchedPlatform?.items && matchedPlatform.items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedPlatform.items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group flex items-center justify-between p-4 rounded-xl bg-surface border border-border hover:border-accent/40 hover:bg-surface-2 transition-all no-underline"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Sparkles
                    size={15}
                    className="text-accent shrink-0 opacity-70 group-hover:opacity-100"
                  />
                  <span className="text-sm font-medium text-text truncate">{item.name}</span>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-muted shrink-0 ml-3">
                  {item.type}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-surface border border-border text-center">
            <p className="text-sm text-muted mb-4">
              No preset problems are listed for{" "}
              <strong className="text-text">{platformTitle}</strong> yet.
            </p>
            <Link
              to="/editor"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-mono font-semibold hover:opacity-90 transition-opacity"
            >
              <Code2 size={14} />
              Launch C++ Sandbox
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Visualizer;
