<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/resourcebox — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-resourcebox-v1`
- **Display Name**: ResourceBox Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `resourceboxOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `resourceboxOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 22 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResourceDefinition` (PK: `entityId`) — A TypeBox-inspired RDF resource schema definition used to generate typed TypeScript resources.
- `OntologyClass` (PK: `entityId`) — An OWL/RDFS class definition within the ResourceBox ontology layer.
- `PropertyDefinition` (PK: `entityId`) — An RDF property definition with range and cardinality constraints.
- `ShapeSpecification` (PK: `entityId`) — A SHACL Core shape used for validating RDF resource instances.
- `InferenceRule` (PK: `entityId`) — An RDFS or OWL Lite inference rule applied during ontology reasoning.
- `NamespaceDeclaration` (PK: `entityId`) — An RDF namespace prefix declaration used across ontology definitions.
