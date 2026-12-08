<!-- source: https://impatientprogramming.org/tools/proof/ · fetched: 2026-12-04 · license: CC BY 4.0, Obie Fernandez -->

# Proof

Serves rules 13, 16.


## Model checkers, verifiers and contracts

- **CBMC** · C/C++ · Start here — Bounded model checker for C and C++ that finds assertion failures and memory errors. A harness reads like a test yet covers every input within a bound, and AWS uses it on core libraries. [source](https://github.com/diffblue/cbmc)
- **Checker Framework** · JVM · Start here — Pluggable type checkers for Java that enforce nullness, resource and custom rules at compile time. Violations fail the build at compile time, so an agent has no runtime path around them. [source](https://github.com/typetools/checker-framework)
- **Dafny** · any · Start here — Verification-aware language where a solver proves contracts and the code compiles to several target languages. Specs and code live together and the proof has to pass, which suits an agent that retries until the verifier is satisfied. [source](https://github.com/dafny-lang/dafny)
- **Gobra** · Go · Start here — Verifier for Go programs using contract annotations, built on Viper. One of very few ways to prove Go code, and the SCION network stack uses it.
- **icontract** · Python · Start here — Design by contract for Python with preconditions, postconditions and invariants as decorators. Pre- and postconditions become runtime guardrails, and icontract-hypothesis can generate tests from them.
- **Kani** · Rust · Start here — Bit-precise model checker for Rust that proves harnesses hold for all inputs within bounds. A harness reads like a test yet proves the property, so unsafe Rust gets checked without learning a proof language. [source](https://github.com/model-checking/kani)
- **Liquid Haskell** · Haskell/OCaml · Start here — Adds refinement types to Haskell so the compiler proves properties like non-empty lists or bounds. Contracts live in types, so the compiler checks them on every build. [source](https://github.com/ucsd-progsys/liquidhaskell)
- **SPARK (GNATprove)** · any · Start here — Ada subset with contracts that the GNATprove tool proves free of runtime errors. The mature example of contracts enforced by proof in production, notably in aerospace and rail. [source](https://github.com/AdaCore/spark2014)
- **Stainless** · JVM · Start here — Verifier for a functional subset of Scala that proves contracts and termination. Brings proof-backed contracts to Scala for teams that need guarantees on core logic. [source](https://github.com/epfl-lara/stainless)
- **Stateright** · Rust · Start here — Model checker for distributed protocols written in Rust, which can also run the checked actors as real code. Bridges a protocol model and a running implementation, so the checked design is the shipped code. [source](https://github.com/stateright/stateright)
- **TLA+ (TLC and Toolbox)** · any · Start here — Specification language and model checker for describing and checking concurrent and distributed designs. A TLA+ spec is a contract for a protocol that TLC checks exhaustively, and agents now draft them with some success. [source](https://github.com/tlaplus/tlaplus)
- **Alloy** · any — Lightweight modeling language that finds counterexamples to claims about data models and rules. A quick way to find holes in a data model or permission design before agents build on it. [source](https://github.com/AlloyTools/org.alloytools.alloy)
- **Apalache** · any — Symbolic model checker for TLA+ that uses an SMT solver on large or infinite state spaces. Handles specs with big integers and parameters that stall TLC, giving faster feedback inside an agent loop. [source](https://github.com/apalache-mc/apalache)
- **Concuerror** · Elixir — Concuerror finds concurrency errors in Erlang programs. It helps catch concurrency bugs that only appear in rare schedules.
- **Creusot** · Rust — Deductive verifier for Rust that translates programs to Why3 for proving. Gives stronger guarantees than bounded checks for algorithmic Rust and asks for more proof effort.
- **deal** · Python — Design by contract for Python with runtime checks, linting and automatic test generation. Contracts can also be proven with Z3 and run under pytest. [source](https://github.com/life4/deal)
- **F*** · .NET, C/C++, Haskell/OCaml — Proof-oriented language that extracts verified code to OCaml, F# or C. Verified crypto and parsers written in it ship in real products, and researchers are testing agents on it. [source](https://github.com/FStarLang/FStar)
- **Frama-C** · C/C++ — Analysis platform for C that checks ACSL contract annotations with proof plugins. Contract comments in C can be proven with the WP plugin, which suits embedded and safety-critical code. [source](https://git.frama-c.com/pub/frama-c)
- **GraphWalker** · JVM — Model-based testing tool that walks a graph model of the system to generate test paths. A graph of states and transitions gives the team a model to generate paths from and explicit coverage targets. [source](https://github.com/GraphWalker/graphwalker-project)
- **Lean 4** · any — Programming language and proof assistant where a small trusted kernel checks every proof. A machine-checked proof is a hard gate an agent cannot talk past, and AI provers target it. [source](https://github.com/leanprover/lean4)
- **Nagini** · Python — Static verifier for statically typed Python using contract annotations, built on Viper. A rare prover for Python, though research-grade and limited to a subset.
- **OpenJML** · JVM — Checks Java code against JML contract annotations by static verification and runtime checks. Gives Java a path to proven contracts, though use is mostly academic. [source](https://github.com/OpenJML/OpenJML)
- **P language** · any — State-machine language for modeling distributed systems, used by AWS teams on S3, DynamoDB and EC2. The repo ships PeasyAI, an MCP tool that lets Claude Code and Cursor write and fix P models. [source](https://github.com/p-org/P)
- **Quint** · JS/TS — Executable specification language with TypeScript-like syntax that runs on the Apalache checker. Developers and agents both read the syntax easily, and the simulator and REPL give quick checks of a spec. [source](https://github.com/quint-co/quint)
- **Rocq (Coq)** · any — Proof assistant, renamed from Coq, for proving programs and mathematical statements correct. Verified compilers and kernels are built on it, and its proofs are checked mechanically. [source](https://github.com/rocq-prover/rocq)
- **Specula** · any — LLM framework that derives TLA+ specs from source code and validates them against real traces. Shows the loop IMP wants: an agent drafts the spec from code, then trace checking ties it to behavior.
- **Verus** · Rust — Verifier for Rust that proves code meets specs written in Rust syntax, using an SMT solver. The main target for LLM proof-writing research, since specs stay in Rust and the solver checks every step. [source](https://github.com/verus-lang/verus)
- **XState + @xstate/test** · JS/TS — State machine library whose models can generate test paths that drive the real UI or service. The state machine is the contract, and generated paths test the implementation against it. [source](https://github.com/statelyai/xstate)

## Gone quiet

- **Prusti** · Rust — Rust verifier built on Viper that checks contracts written as attributes. Attribute-style pre- and postconditions read like design by contract and are easy for an agent to write.
