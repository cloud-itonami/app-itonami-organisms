export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organisms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organisms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganismregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganisms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Organism Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking biological organism specimens, their genomic profiles, and persistence lifecycle within the Itonami cloud platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-organism-registry-osdk/1" as const;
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
  "PersistenceRecord": "entityId",
  "RuntimeEnvironment": "entityId",
  "RepositoryContract": "entityId",
  "StorageProfile": "entityId"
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
  "archive-persistence-record": {
    "objectType": "PersistenceRecord",
    "primaryKey": "entityId"
  },
  "activate-runtime-environment": {
    "objectType": "RuntimeEnvironment",
    "primaryKey": "entityId"
  },
  "deprecate-repository-contract": {
    "objectType": "RepositoryContract",
    "primaryKey": "entityId"
  },
  "rotate-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
