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

export const objResourceDefinition = defineObject({
  apiName: "ResourceDefinition",
  displayName: "Resource Definition",
  pluralDisplayName: "Resource Definitions",
  description: "A TypeBox-inspired RDF resource schema definition used to generate typed TypeScript resources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iri: str(),
    label: str(),
    version: str(),
    isActive: bool(),
    lastModified: ts(),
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

export const objOntologyClass = defineObject({
  apiName: "OntologyClass",
  displayName: "Ontology Class",
  pluralDisplayName: "Ontology Classes",
  description: "An OWL/RDFS class definition within the ResourceBox ontology layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    classIri: str(),
    displayName: str(),
    subClassOf: str(),
    isAbstract: bool(),
    created: ts(),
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

export const objPropertyDefinition = defineObject({
  apiName: "PropertyDefinition",
  displayName: "Property Definition",
  pluralDisplayName: "Property Definitions",
  description: "An RDF property definition with range and cardinality constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyIri: str(),
    rangeType: str(),
    minCardinality: int(),
    maxCardinality: int(),
    isFunctional: bool(),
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

export const objShapeSpecification = defineObject({
  apiName: "ShapeSpecification",
  displayName: "Shape Specification",
  pluralDisplayName: "Shape Specifications",
  description: "A SHACL Core shape used for validating RDF resource instances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shapeIri: str(),
    targetClass: str(),
    validationLevel: str(),
    isActive: bool(),
    lastValidated: ts(),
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

export const objInferenceRule = defineObject({
  apiName: "InferenceRule",
  displayName: "Inference Rule",
  pluralDisplayName: "Inference Rules",
  description: "An RDFS or OWL Lite inference rule applied during ontology reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleType: str(),
    premiseIri: str(),
    conclusionIri: str(),
    confidence: dbl(),
    isEnabled: bool(),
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

export const objNamespaceDeclaration = defineObject({
  apiName: "NamespaceDeclaration",
  displayName: "Namespace Declaration",
  pluralDisplayName: "Namespace Declarations",
  description: "An RDF namespace prefix declaration used across ontology definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    prefix: str(),
    namespaceIri: str(),
    isDefault: bool(),
    registeredAt: ts(),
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

export const linkDefinesProperty = defineLink({
  apiName: "definesProperty",
  one: {
    object: objOntologyClass,
    metadata: {
      apiName: "definedProperties",
      displayName: "definedProperties",
      pluralDisplayName: "definedProperties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyDefinition,
    metadata: {
      apiName: "definingClass",
      displayName: "definingClass",
      pluralDisplayName: "definingClass",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainsResource = defineLink({
  apiName: "constrainsResource",
  one: {
    object: objShapeSpecification,
    metadata: {
      apiName: "constrainedResources",
      displayName: "constrainedResources",
      pluralDisplayName: "constrainedResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceDefinition,
    metadata: {
      apiName: "constrainingShape",
      displayName: "constrainingShape",
      pluralDisplayName: "constrainingShape",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppliesInference = defineLink({
  apiName: "appliesInference",
  one: {
    object: objInferenceRule,
    metadata: {
      apiName: "inferredClasses",
      displayName: "inferredClasses",
      pluralDisplayName: "inferredClasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOntologyClass,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresNamespace = defineLink({
  apiName: "declaresNamespace",
  one: {
    object: objResourceDefinition,
    metadata: {
      apiName: "usedNamespaces",
      displayName: "usedNamespaces",
      pluralDisplayName: "usedNamespaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNamespaceDeclaration,
    metadata: {
      apiName: "declaringResource",
      displayName: "declaringResource",
      pluralDisplayName: "declaringResource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesShape = defineLink({
  apiName: "validatesShape",
  one: {
    object: objShapeSpecification,
    metadata: {
      apiName: "validatedClasses",
      displayName: "validatedClasses",
      pluralDisplayName: "validatedClasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOntologyClass,
    metadata: {
      apiName: "validatingShape",
      displayName: "validatingShape",
      pluralDisplayName: "validatingShape",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "resourceboxOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "resourceboxOntologyGovernedRecords",
      displayName: "resourceboxOntologyGovernedRecords",
      pluralDisplayName: "resourceboxOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceDefinition,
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
  apiName: "resourceboxOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "resourceboxOntologyDomainItems",
      displayName: "resourceboxOntologyDomainItems",
      pluralDisplayName: "resourceboxOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterResourceDefinition = defineCreateObjectAction({
  objectType: objResourceDefinition,
  apiName: "register-resource-definition",
  displayName: "Register Resource Definition",
  description: "Registers a new TypeBox-inspired RDF resource definition into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iri: reqStr(),
    label: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteOntologyClass = defineCreateObjectAction({
  objectType: objOntologyClass,
  apiName: "promote-ontology-class",
  displayName: "Promote Ontology Class",
  description: "Promotes a draft class to an active OWL class with full RDFS closure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    classIri: reqStr(),
    displayName: reqStr(),
    subClassOf: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateShapeSpecification = defineCreateObjectAction({
  objectType: objShapeSpecification,
  apiName: "validate-shape-specification",
  displayName: "Validate Shape Specification",
  description: "Runs SHACL Core validation against all linked resource definitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shapeIri: reqStr(),
    targetClass: reqStr(),
    validationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableInferenceRule = defineCreateObjectAction({
  objectType: objInferenceRule,
  apiName: "enable-inference-rule",
  displayName: "Enable Inference Rule",
  description: "Activates an inference rule for RDFS/OWL Lite reasoning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleType: reqStr(),
    premiseIri: reqStr(),
    conclusionIri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecatePropertyDefinition = defineCreateObjectAction({
  objectType: objPropertyDefinition,
  apiName: "deprecate-property-definition",
  displayName: "Deprecate Property Definition",
  description: "Marks a property definition as deprecated and removes it from active shapes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    propertyIri: reqStr(),
    rangeType: reqStr(),
    minCardinality: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
