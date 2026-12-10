import { useState, useRef, useEffect, useCallback } from "react";
// @ts-ignore
import EngineWorker from "../../../lib/engine.worker?worker";

export interface LiveInputPrompt {
  variable: string;
  varType: string;
  line: number;
  outputSoFar: string;
}

interface UseEngineWorkerOptions {
  code: string;
  lang: string;
  stdin?: string;
  onStdinChange?: (nextStdin: string) => void;
  onSimulationStart: () => void;
}

const WORKER_TIMEOUT_MS = 15000;

export function useEngineWorker({
  code,
  lang,
  stdin = "",
  onStdinChange,
  onSimulationStart,
}: UseEngineWorkerOptions) {
  const [snapshots, setSnapshots] = useState<any[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputPrompt, setInputPrompt] = useState<LiveInputPrompt | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isCompilingRef = useRef(false);
  const sessionStdinRef = useRef<string>("");

  const clearWorkerTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const terminateWorker = useCallback(() => {
    clearWorkerTimeout();
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
  }, [clearWorkerTimeout]);

  useEffect(() => {
    return () => {
      terminateWorker();
    };
  }, [terminateWorker]);

  useEffect(() => {
    if (isCompilingRef.current) {
      terminateWorker();
      isCompilingRef.current = false;
      setIsCompiling(false);
    }
    setInputPrompt(null);
    setSnapshots([]);
    setError(null);
  }, [code, terminateWorker]);

  const runWorkerWithStdin = useCallback(
    (effectiveStdin: string, interactive: boolean, isContinuation: boolean) => {
      if (lang !== "c++") return;

      if (isCompilingRef.current && workerRef.current) {
        terminateWorker();
      }

      sessionStdinRef.current = effectiveStdin;
      isCompilingRef.current = true;
      setIsCompiling(true);
      setError(null);
      setInputPrompt(null);

      if (!isContinuation) {
        setSnapshots([]);
        onSimulationStart();
      }

      const worker = workerRef.current ?? new EngineWorker();
      workerRef.current = worker;

      clearWorkerTimeout();
      timeoutRef.current = setTimeout(() => {
        if (workerRef.current !== worker) return;
        terminateWorker();
        isCompilingRef.current = false;
        setIsCompiling(false);
        setError("Execution timed out (possible infinite loop or excessive recursion).");
      }, WORKER_TIMEOUT_MS);

      worker.onmessage = (e) => {
        if (workerRef.current !== worker) return;
        clearWorkerTimeout();

        const {
          success,
          needsInput,
          variable,
          varType,
          line,
          outputSoFar,
          snapshots: workerSnapshots,
          error: workerError,
        } = e.data;

        isCompilingRef.current = false;
        setIsCompiling(false);

        if (needsInput) {
          setInputPrompt({
            variable: variable || "input",
            varType: varType || "auto",
            line: typeof line === "number" ? line : 0,
            outputSoFar: typeof outputSoFar === "string" ? outputSoFar : "",
          });
          return;
        }

        if (success) {
          setSnapshots(workerSnapshots);
        } else {
          console.error("FATAL ENGINE CRASH:", workerError);
          setError(workerError || "Compilation Failed. Check syntax or engine limits.");
        }
      };

      worker.onerror = (err) => {
        if (workerRef.current !== worker) return;
        clearWorkerTimeout();
        console.error("Worker Thread Error:", err);
        setError("A fatal worker error occurred (Out of Memory / Timeout).");
        isCompilingRef.current = false;
        setIsCompiling(false);
        terminateWorker();
      };

      worker.postMessage({ sourceCode: code, stdin: effectiveStdin, interactive });
    },
    [code, lang, onSimulationStart, clearWorkerTimeout, terminateWorker],
  );

  const handleSimulate = useCallback(
    (overrideStdin?: string, interactive: boolean = true) => {
      const effectiveStdin = overrideStdin !== undefined ? overrideStdin : stdin;
      runWorkerWithStdin(effectiveStdin, interactive, false);
    },
    [stdin, runWorkerWithStdin],
  );

  const submitInteractiveInput = useCallback(
    (chunk: string) => {
      const trimmed = chunk.trim();
      const prev = sessionStdinRef.current.trim();
      const nextStdin = prev && trimmed ? `${prev}\n${trimmed}` : prev || trimmed;
      sessionStdinRef.current = nextStdin;
      onStdinChange?.(nextStdin);
      runWorkerWithStdin(nextStdin, true, true);
    },
    [onStdinChange, runWorkerWithStdin],
  );

  const skipInteractiveInput = useCallback(() => {
    runWorkerWithStdin(sessionStdinRef.current, false, true);
  }, [runWorkerWithStdin]);

  const cancelInteractiveInput = useCallback(() => {
    setInputPrompt(null);
  }, []);

  const handleResetError = useCallback(() => {
    if (isCompilingRef.current) {
      terminateWorker();
      isCompilingRef.current = false;
    }
    setInputPrompt(null);
    setError(null);
    setIsCompiling(false);
    setSnapshots([]);
  }, [terminateWorker]);

  return {
    snapshots,
    isCompiling,
    error,
    inputPrompt,
    handleSimulate,
    submitInteractiveInput,
    skipInteractiveInput,
    cancelInteractiveInput,
    handleResetError,
    setSnapshots,
  };
}
