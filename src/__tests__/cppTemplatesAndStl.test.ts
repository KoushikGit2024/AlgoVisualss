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

describe("C++ Templates, Specializations, Functors & Smart Pointers", () => {
  it("supports class template primary, full specialization, and partial pointer specialization", async () => {
    const out = await runCpp(`
#include <iostream>
#include <string>
using namespace std;

namespace Utilities {
template<typename T>
class Box {
private:
    T value;
public:
    explicit Box(const T& v) : value(v) {}
    friend ostream& operator<<(ostream& os, const Box& b) {
        os << b.value;
        return os;
    }
};

template<>
class Box<string> {
private:
    string value;
public:
    explicit Box(const string& v) : value(v) {}
    friend ostream& operator<<(ostream& os, const Box& b) {
        os << '"' << b.value << '"';
        return os;
    }
};

template<typename T>
class Box<T*> {
private:
    T* ptr;
public:
    explicit Box(T* p = nullptr) : ptr(p) {}
    void print() const {
        if (ptr) cout << *ptr;
        else cout << "nullptr";
    }
};
}

int main() {
    Utilities::Box<int> ib(42);
    Utilities::Box<string> sb("Spec");
    int x = 99;
    Utilities::Box<int*> pb(&x);
    cout << ib << "|" << sb << "|";
    pb.print();
    return 0;
}
`);
    expect(out).toBe('42|"Spec"|99');
  });

  it("supports non-type template parameters, static template methods, and template-template functors", async () => {
    const out = await runCpp(`
#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

template<typename T, size_t Rows, size_t Cols>
class Matrix {
private:
    T data[Rows][Cols];
public:
    Matrix() {
        for (size_t i = 0; i < Rows; ++i)
            for (size_t j = 0; j < Cols; ++j)
                data[i][j] = T();
    }
    void set(size_t r, size_t c, const T& v) { data[r][c] = v; }
    const T& get(size_t r, size_t c) const { return data[r][c]; }
};

template<typename T>
class Statistics {
public:
    static T sum(const vector<T>& vals) {
        return accumulate(vals.begin(), vals.end(), T());
    }
    static double average(const vector<T>& vals) {
        if (vals.empty()) return 0.0;
        return static_cast<double>(sum(vals)) / vals.size();
    }
};

template<typename T>
struct Greater {
    bool operator()(const T& a, const T& b) const { return a > b; }
};

template<typename T, template<typename> class Comp>
class SortedCollection {
private:
    vector<T> values;
public:
    void add(const T& v) {
        values.push_back(v);
        sort(values.begin(), values.end(), Comp<T>());
    }
    void print() const {
        for (size_t i = 0; i < values.size(); ++i) {
            if (i > 0) cout << ",";
            cout << values[i];
        }
    }
};

int main() {
    Matrix<int, 2, 2> m;
    m.set(0, 1, 7);
    m.set(1, 0, 3);
    vector<int> nums = {5, 2, 8, 5};
    SortedCollection<int, Greater> sc;
    sc.add(10);
    sc.add(40);
    sc.add(25);
    cout << m.get(0, 1) + m.get(1, 0) << "|"
         << Statistics<int>::sum(nums) << "|"
         << Statistics<int>::average(nums) << "|";
    sc.print();
    return 0;
}
`);
    expect(out).toBe("10|20|5|40,25,10");
  });

  it("supports unique_ptr, type_traits, boolalpha, and custom begin/end containers", async () => {
    const out = await runCpp(`
#include <iostream>
#include <memory>
#include <vector>
#include <type_traits>
using namespace std;

struct Item {
    int code;
    Item(int c) : code(c) {}
    int getCode() const { return code; }
};

template<typename T>
class Bag {
private:
    vector<T> items;
public:
    void add(const T& v) { items.push_back(v); }
    auto begin() const { return items.begin(); }
    auto end() const { return items.end(); }
};

int main() {
    unique_ptr<Item> up(new Item(123));
    Bag<int> b;
    b.add(3);
    b.add(6);
    int total = 0;
    for (auto x : b) total += x;
    cout << boolalpha
         << up->getCode() << "|"
         << total << "|"
         << is_integral<int>::value << "|"
         << is_integral<double>::value << "|"
         << is_pointer<int*>::value;
    return 0;
}
`);
    expect(out).toBe("123|9|true|false|true");
  });

  it("applies iomanip setw, setfill, left/right, fixed, setprecision, and multi-space literals", async () => {
    const out = await runCpp(`
#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
    vector<int> vals = {10, 20};
    for (vector<int>::const_iterator it = vals.begin(); it != vals.end(); ++it) {
        cout << *it << "  ";
    }
    cout << endl;
    cout << setw(4) << 1 << setw(4) << 2 << endl;
    cout << fixed << setprecision(2) << 3.14159 << "|" << left << setw(5) << setfill('.') << 7;
    return 0;
}
`);
    expect(out).toBe("10  20  \n   1   2\n3.14|7....");
  });
});
