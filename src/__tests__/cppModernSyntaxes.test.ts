/// <reference types="node" />
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Parser, Language } from "web-tree-sitter";
import { preprocessCppSource } from "../interpreter/ir/modules/Preprocessor";
import { IRBuilder } from "../interpreter/ir/IRBuilder";
import { ExecutionEngine } from "../interpreter/engine/ExecutionEngine";

async function runCpp(code: string): Promise<string> {
  await Parser.init();
  const parser = new Parser();
  const wasmPath = path.resolve(process.cwd(), "public", "tree-sitter-cpp.wasm");
  const lang = await Language.load(new Uint8Array(readFileSync(wasmPath)));
  parser.setLanguage(lang);
  const tree = parser.parse(preprocessCppSource(code));
  if (!tree) throw new Error("Failed to parse C++ source");
  const ir = new IRBuilder().build(tree.rootNode as any);
  const engine = new ExecutionEngine();
  engine.loadProgram(ir);
  engine.run();
  const snaps = engine.getSnapshots();
  return snaps[snaps.length - 1]?.state?.output ?? "";
}

describe("Modern C++17/20 Interpreter Syntaxes (Phases 1-4)", () => {
  it("Phase 1: structured bindings, trailing return types, decltype, and function pointers", async () => {
    const out = await runCpp(`
#include <iostream>
#include <map>
using namespace std;

auto add(int a, int b) -> int { return a + b; }
int applyOp(int a, int b, int (*op)(int, int)) { return op(a, b); }
struct Point { int x; int y; };

int main() {
  pair<int, int> p = {10, 20};
  auto [px, py] = p;
  Point pt = {3, 4};
  auto& [sx, sy] = pt;
  decltype(px) z = px + py;
  decltype(auto) w = z + sx + sy;
  auto cmp = [](int a, int b) -> bool { return a < b; };
  int (*fp)(int, int) = add;
  map<string, int> mp;
  mp["a"] = 1;
  mp["b"] = 2;
  int total = 0;
  for (const auto& [k, v] : mp) total += v;
  cout << px << "," << py << "," << z << "," << w << "," << cmp(1, 2) << "," << fp(7, 8) << "," << applyOp(5, 6, add) << "," << total;
  return 0;
}
`);
    expect(out).toBe("10,20,30,37,1,15,11,3");
  });

  it("Phase 2: RAII destructors, delete, =default, =delete, operator casts, and bitfields", async () => {
    const out = await runCpp(`
#include <iostream>
using namespace std;

class Base {
public:
  Base() = default;
  virtual ~Base() { cout << "~Base;"; }
  friend class Helper;
};

class Box : public Base {
public:
  int flags : 4;
  Box() = default;
  Box(int f) { flags = f; }
  ~Box() { cout << "~Box(" << flags << ");"; }
  operator bool() const { return flags != 0; }
  operator int() const { return flags * 10; }
};

int main() {
  {
    Box b;
    b.flags = 21;
    cout << b.flags << ";";
    if (b) cout << "T;";
    cout << static_cast<int>(b) << ";";
    Box z;
    z.flags = 0;
    if (!z) cout << "F;";
  }
  Base* ptr = new Box(3);
  delete ptr;
  return 0;
}
`);
    expect(out).toBe("5;T;50;F;~Box(0);~Base;~Box(5);~Base;~Box(3);~Base;");

    await expect(
      runCpp(`
class NoCopy {
public:
  NoCopy() = default;
  NoCopy(int x) = delete;
};
int main() { NoCopy n(1); return 0; }
`),
    ).rejects.toThrow(/deleted/i);
  });

  it("Phase 3: pointers to members, <=>, alignof, noexcept, typeid, and user-defined literals", async () => {
    const out = await runCpp(`
#include <iostream>
using namespace std;

int operator"" _km(unsigned long long v) { return v * 1000; }
class Animal { public: int legs; Animal(int l) { legs = l; } };
class Dog : public Animal { public: Dog() : Animal(4) {} };

int main() {
  Dog d;
  Animal* ap = &d;
  int Animal::*pm = &Animal::legs;
  cout << (d.*pm) << "," << (ap->*pm) << ","
       << ((3 <=> 5) < 0) << "," << ((5 <=> 5) == 0) << "," << ((7 <=> 5) > 0) << ","
       << alignof(char) << "," << alignof(int) << "," << alignof(double) << ","
       << noexcept(1 + 2) << "," << typeid(*ap).name() << "," << 5_km;
  return 0;
}
`);
    expect(out).toBe("4,4,1,1,1,1,4,8,1,Dog,5000");
  });

  it("Phase 4: variadic templates, fold expressions, sizeof..., concepts, and requires", async () => {
    const out = await runCpp(`
#include <iostream>
using namespace std;

template <typename T>
concept Addable = requires(T a, T b) { a + b; };

template <typename... Args>
int sumLeft(Args... args) { return (... + args); }

template <typename... Args>
int sumInit(Args... args) { return (100 + ... + args); }

template <typename... Args>
int subRight(Args... args) { return (args - ...); }

template <typename... Args>
int cnt(Args... args) { return sizeof...(args); }

template <typename T>
requires (sizeof(T) >= 4)
T id(T x) { return x; }

template <typename T> struct Wrap { T v; };
template struct Wrap<int>;

int main() {
  cout << sumLeft(1, 2, 3, 4) << "," << sumInit(10, 20) << ","
       << subRight(10, 3, 2) << "," << cnt(1, 2, 3, 4, 5) << "," << id(42);
  return 0;
}
`);
    expect(out).toBe("10,130,9,5,42");
  });
});
