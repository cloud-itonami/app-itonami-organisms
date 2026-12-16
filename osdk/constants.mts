export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organisms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organisms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganisms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganisms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Organisms Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for managing biological specimen records, genomic profiles, runtime environments, storage profiles, repository contracts, and persistence records within the Itonami organism platform" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiOrganismsToRepositoryAnchor",
    "fromObject": "OrganismSpecimen",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiOrganismsToCanonicalParent",
    "fromObject": "OrganismSpecimen",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-organisms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrganismSpecimen": "entityId",
  "GenomicProfile": "entityId",
  "RuntimeEnvironment": "entityId",
  "StorageProfile": "entityId",
  "RepositoryContract": "entityId",
  "PersistenceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-organism-specimen": {
    "objectType": "OrganismSpecimen",
    "primaryKey": "entityId"
  },
  "update-genomic-profile": {
    "objectType": "GenomicProfile",
    "primaryKey": "entityId"
  },
  "activate-runtime-environment": {
    "objectType": "RuntimeEnvironment",
    "primaryKey": "entityId"
  },
  "rotate-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "entityId"
  },
  "deprecate-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  },
  "archive-persistence-record": {
    "objectType": "PersistenceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
