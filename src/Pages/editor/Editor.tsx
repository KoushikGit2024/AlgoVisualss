import { safeGetItem } from "../../lib/safeStorage";
import { useState, Suspense, lazy } from "react";
const CodeWindow = lazy(() => import("../../codeVisualizer/CodeWindow"));
import SEO from "../../components/SEO";
const Editor = () => {
  const [storedCode] = useState<string>(() => {
    const code = safeGetItem("editor-code");
    const defaultCode = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`;
    return code || defaultCode;
  });
  return (
    <>
      <SEO
        title="Interactive C++ Code Editor"
        description="Interactive C++ code editor sandbox with real-time algorithmic execution, step-by-step memory tracking, and data structure visualization."
        canonical="https://algovisuals-na1c.onrender.com/editor"
      />
      <div className="w-full h-full min-h-0 overflow-hidden flex flex-col">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-muted">
              Loading Editor...
            </div>
          }
        >
          <CodeWindow
            codeObject={{
              "c++": `${storedCode}`,
            }}
          />
        </Suspense>
      </div>
    </>
  );
};

export default Editor;
