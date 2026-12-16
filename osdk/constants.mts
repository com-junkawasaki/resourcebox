export const REPO_FULL_NAME = "com-junkawasaki/resourcebox" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-resourcebox-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.resourceboxontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiResourcebox" as const;
export const ONTOLOGY_DISPLAY_NAME = "ResourceBox Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for RDF resource type definitions, SHACL shapes, OWL classes, and inference rules managed through the ResourceBox TypeScript toolkit." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "resourceboxOntologyToRepositoryAnchor",
    "fromObject": "ResourceDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "resourceboxOntologyToCanonicalParent",
    "fromObject": "ResourceDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 22 as const;
export const SDK_PACKAGE_NAME = "@itonami/resourcebox-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResourceDefinition": "entityId",
  "OntologyClass": "entityId",
  "PropertyDefinition": "entityId",
  "ShapeSpecification": "entityId",
  "InferenceRule": "entityId",
  "NamespaceDeclaration": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-resource-definition": {
    "objectType": "ResourceDefinition",
    "primaryKey": "entityId"
  },
  "promote-ontology-class": {
    "objectType": "OntologyClass",
    "primaryKey": "entityId"
  },
  "validate-shape-specification": {
    "objectType": "ShapeSpecification",
    "primaryKey": "entityId"
  },
  "enable-inference-rule": {
    "objectType": "InferenceRule",
    "primaryKey": "entityId"
  },
  "deprecate-property-definition": {
    "objectType": "PropertyDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
