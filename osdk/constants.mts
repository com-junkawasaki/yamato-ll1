export const REPO_FULL_NAME = "com-junkawasaki/yamato-ll1" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-yamato-ll1-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.yamatoll1acjontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiYamatoLl1" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yamato LL1 ACJ Parser Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for modeling the Attempto Controlled Japanese (ACJ) grammar, lexer, parser, and web interface artifacts used by the yamato-ll1 recursive-descent LL(1) parser." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yamatoLl1AcjOntologyToRepositoryAnchor",
    "fromObject": "AcjGrammarRule",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yamatoLl1AcjOntologyToCanonicalParent",
    "fromObject": "AcjGrammarRule",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/yamato-ll1-acj-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AcjGrammarRule": "entityId",
  "LexerToken": "entityId",
  "ParseTreeNode": "entityId",
  "AcjSentence": "entityId",
  "WasmBuildArtifact": "entityId",
  "AcjPaperSection": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-grammar-rule": {
    "objectType": "AcjGrammarRule",
    "primaryKey": "entityId"
  },
  "validate-acj-sentence": {
    "objectType": "AcjSentence",
    "primaryKey": "entityId"
  },
  "deploy-wasm-artifact": {
    "objectType": "WasmBuildArtifact",
    "primaryKey": "entityId"
  },
  "promote-paper-section": {
    "objectType": "AcjPaperSection",
    "primaryKey": "entityId"
  },
  "annotate-parse-tree": {
    "objectType": "ParseTreeNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
