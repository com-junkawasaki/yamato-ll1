import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAcjGrammarRule = defineObject({
  apiName: "AcjGrammarRule",
  displayName: "ACJ Grammar Rule",
  pluralDisplayName: "ACJ Grammar Rules",
  description: "A production rule in the Attempto Controlled Japanese LL(1) grammar, such as sentence, clause, np, or vp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleBody: str(),
    isRecursive: bool(),
    isEpsilon: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexerToken = defineObject({
  apiName: "LexerToken",
  displayName: "Lexer Token",
  pluralDisplayName: "Lexer Tokens",
  description: "A lexical token produced by the yamato-ll1 lexer, representing morphemes such as nouns, verbs, case particles, or auxiliaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenType: str(),
    tokenText: str(),
    startOffset: int(),
    endOffset: int(),
    lineNumber: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParseTreeNode = defineObject({
  apiName: "ParseTreeNode",
  displayName: "Parse Tree Node",
  pluralDisplayName: "Parse Tree Nodes",
  description: "A node in the abstract syntax tree produced by the yamato-ll1 recursive-descent parser for an ACJ sentence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    depth: int(),
    isLeaf: bool(),
    sourceText: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcjSentence = defineObject({
  apiName: "AcjSentence",
  displayName: "ACJ Sentence",
  pluralDisplayName: "ACJ Sentences",
  description: "A complete sentence in Attempto Controlled Japanese that has been parsed and validated by the yamato-ll1 parser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceText: str(),
    romajiText: str(),
    isValid: bool(),
    parseDurationMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmBuildArtifact = defineObject({
  apiName: "WasmBuildArtifact",
  displayName: "WASM Build Artifact",
  pluralDisplayName: "WASM Build Artifacts",
  description: "A compiled WebAssembly binary or build output used to serve the yamato-ll1 parser in the browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    buildVersion: str(),
    sizeBytes: int(),
    isDeployed: bool(),
    builtAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcjPaperSection = defineObject({
  apiName: "AcjPaperSection",
  displayName: "ACJ Paper Section",
  pluralDisplayName: "ACJ Paper Sections",
  description: "A section of the arXiv paper describing the yamato-ll1 parser and the ACJ language design.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionTitle: str(),
    sectionOrder: int(),
    isDraft: bool(),
    wordCount: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGrammarRuleProducesToken = defineLink({
  apiName: "grammarRuleProducesToken",
  one: {
    object: objAcjGrammarRule,
    metadata: {
      apiName: "producedTokens",
      displayName: "producedTokens",
      pluralDisplayName: "producedTokens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexerToken,
    metadata: {
      apiName: "producingRule",
      displayName: "producingRule",
      pluralDisplayName: "producingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTokenFeedsParseTree = defineLink({
  apiName: "tokenFeedsParseTree",
  one: {
    object: objLexerToken,
    metadata: {
      apiName: "parseTreeNodes",
      displayName: "parseTreeNodes",
      pluralDisplayName: "parseTreeNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParseTreeNode,
    metadata: {
      apiName: "sourceToken",
      displayName: "sourceToken",
      pluralDisplayName: "sourceToken",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParseTreeYieldsSentence = defineLink({
  apiName: "parseTreeYieldsSentence",
  one: {
    object: objParseTreeNode,
    metadata: {
      apiName: "rootSentences",
      displayName: "rootSentences",
      pluralDisplayName: "rootSentences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcjSentence,
    metadata: {
      apiName: "rootNode",
      displayName: "rootNode",
      pluralDisplayName: "rootNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmBuildServesParser = defineLink({
  apiName: "wasmBuildServesParser",
  one: {
    object: objWasmBuildArtifact,
    metadata: {
      apiName: "parsedSentences",
      displayName: "parsedSentences",
      pluralDisplayName: "parsedSentences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcjSentence,
    metadata: {
      apiName: "servingBuild",
      displayName: "servingBuild",
      pluralDisplayName: "servingBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaperSectionDocumentsGrammar = defineLink({
  apiName: "paperSectionDocumentsGrammar",
  one: {
    object: objAcjPaperSection,
    metadata: {
      apiName: "documentedRules",
      displayName: "documentedRules",
      pluralDisplayName: "documentedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcjGrammarRule,
    metadata: {
      apiName: "documentingSection",
      displayName: "documentingSection",
      pluralDisplayName: "documentingSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yamatoLl1AcjOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yamatoLl1AcjOntologyGovernedRecords",
      displayName: "yamatoLl1AcjOntologyGovernedRecords",
      pluralDisplayName: "yamatoLl1AcjOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcjGrammarRule,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yamatoLl1AcjOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yamatoLl1AcjOntologyDomainItems",
      displayName: "yamatoLl1AcjOntologyDomainItems",
      pluralDisplayName: "yamatoLl1AcjOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcjGrammarRule,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGrammarRule = defineCreateObjectAction({
  objectType: objAcjGrammarRule,
  apiName: "register-grammar-rule",
  displayName: "Register Grammar Rule",
  description: "Register a new ACJ grammar rule (production) into the ontology for tracking grammar evolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleBody: reqStr(),
    isRecursive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAcjSentence = defineCreateObjectAction({
  objectType: objAcjSentence,
  apiName: "validate-acj-sentence",
  displayName: "Validate ACJ Sentence",
  description: "Run the yamato-ll1 parser against a candidate sentence and record whether it conforms to the ACJ grammar.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceText: reqStr(),
    romajiText: reqStr(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWasmArtifact = defineCreateObjectAction({
  objectType: objWasmBuildArtifact,
  apiName: "deploy-wasm-artifact",
  displayName: "Deploy WASM Artifact",
  description: "Mark a compiled WebAssembly build as deployed to the web server for browser-based parsing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    buildVersion: reqStr(),
    sizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromotePaperSection = defineCreateObjectAction({
  objectType: objAcjPaperSection,
  apiName: "promote-paper-section",
  displayName: "Promote Paper Section",
  description: "Mark a draft section of the arXiv paper as finalized and ready for submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionTitle: reqStr(),
    sectionOrder: reqInt(),
    isDraft: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnnotateParseTree = defineCreateObjectAction({
  objectType: objParseTreeNode,
  apiName: "annotate-parse-tree",
  displayName: "Annotate Parse Tree",
  description: "Attach linguistic annotations or corrections to a specific node in the parse tree.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    depth: reqInt(),
    isLeaf: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
