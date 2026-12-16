<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/yamato-ll1 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-yamato-ll1-v1`
- **Display Name**: Yamato LL1 ACJ Parser Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yamatoLl1AcjOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yamatoLl1AcjOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AcjGrammarRule` (PK: `entityId`) — A production rule in the Attempto Controlled Japanese LL(1) grammar, such as sentence, clause, np, or vp.
- `LexerToken` (PK: `entityId`) — A lexical token produced by the yamato-ll1 lexer, representing morphemes such as nouns, verbs, case particles, or auxiliaries.
- `ParseTreeNode` (PK: `entityId`) — A node in the abstract syntax tree produced by the yamato-ll1 recursive-descent parser for an ACJ sentence.
- `AcjSentence` (PK: `entityId`) — A complete sentence in Attempto Controlled Japanese that has been parsed and validated by the yamato-ll1 parser.
- `WasmBuildArtifact` (PK: `entityId`) — A compiled WebAssembly binary or build output used to serve the yamato-ll1 parser in the browser.
- `AcjPaperSection` (PK: `entityId`) — A section of the arXiv paper describing the yamato-ll1 parser and the ACJ language design.
