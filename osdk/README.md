<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-organisms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-organisms-v1`
- **Display Name**: Itonami Organisms Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiOrganismsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiOrganismsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `OrganismSpecimen` (PK: `entityId`) — A registered biological specimen record within the Itonami organism repository, representing a unique biological entity under governance.
- `GenomicProfile` (PK: `entityId`) — Genomic sequencing and analysis profile associated with an organism specimen.
- `RuntimeEnvironment` (PK: `entityId`) — Activated runtime environment configuration governing organism processing and execution.
- `StorageProfile` (PK: `entityId`) — Storage configuration profile defining persistence and archival parameters for organism data.
- `RepositoryContract` (PK: `entityId`) — Governance contract defining the scope, obligations, and lifecycle of a repository within the Itonami platform.
- `PersistenceRecord` (PK: `entityId`) — Record of data persistence operations and archival events for organism specimens and genomic profiles.
