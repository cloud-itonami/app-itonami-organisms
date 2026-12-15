import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-organisms under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOrganismSpecimen = defineObject({
  apiName: "OrganismSpecimen",
  displayName: "Organism Specimen",
  pluralDisplayName: "Organism Specimens",
  description: "A biological specimen registered in the Itonami repository for tracking and analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taxonomicName: str(),
    commonName: str(),
    kingdom: str(),
    collectionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenomicProfile = defineObject({
  apiName: "GenomicProfile",
  displayName: "Genomic Profile",
  pluralDisplayName: "Genomic Profiles",
  description: "Sequencing and genomic data profile associated with an organism specimen.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequencingMethod: str(),
    coverageDepth: dbl(),
    assemblyQualityScore: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersistenceRecord = defineObject({
  apiName: "PersistenceRecord",
  displayName: "Persistence Record",
  pluralDisplayName: "Persistence Records",
  description: "Record of data persistence operations and storage state for organism data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storageProfileId: str(),
    operationType: str(),
    recordCount: int(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeEnvironment = defineObject({
  apiName: "RuntimeEnvironment",
  displayName: "Runtime Environment",
  pluralDisplayName: "Runtime Environments",
  description: "Execution environment configuration and state for the Itonami runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    environmentName: str(),
    pythonVersion: str(),
    isHealthy: bool(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "Formal contract definition governing data exchange and behavior within the repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    version: str(),
    isActive: bool(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "Configuration profile defining storage backend and parameters for organism data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backendType: str(),
    retentionDays: int(),
    compressionEnabled: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasGenomicProfile = defineLink({
  apiName: "hasGenomicProfile",
  one: {
    object: objOrganismSpecimen,
    metadata: {
      apiName: "genomicProfiles",
      displayName: "genomicProfiles",
      pluralDisplayName: "genomicProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenomicProfile,
    metadata: {
      apiName: "specimen",
      displayName: "specimen",
      pluralDisplayName: "specimen",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUsesStorageProfile = defineLink({
  apiName: "usesStorageProfile",
  one: {
    object: objPersistenceRecord,
    metadata: {
      apiName: "persistenceRecords",
      displayName: "persistenceRecords",
      pluralDisplayName: "persistenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "storageProfile",
      displayName: "storageProfile",
      pluralDisplayName: "storageProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByContract = defineLink({
  apiName: "governedByContract",
  one: {
    object: objOrganismSpecimen,
    metadata: {
      apiName: "governedSpecimens",
      displayName: "governedSpecimens",
      pluralDisplayName: "governedSpecimens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryContract,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunsInEnvironment = defineLink({
  apiName: "runsInEnvironment",
  one: {
    object: objPersistenceRecord,
    metadata: {
      apiName: "persistenceRecordsViaRunsInEnvironment",
      displayName: "persistenceRecordsViaRunsInEnvironment",
      pluralDisplayName: "persistenceRecordsViaRunsInEnvironment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeEnvironment,
    metadata: {
      apiName: "runtimeEnvironment",
      displayName: "runtimeEnvironment",
      pluralDisplayName: "runtimeEnvironment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoresInProfile = defineLink({
  apiName: "storesInProfile",
  one: {
    object: objGenomicProfile,
    metadata: {
      apiName: "genomicProfiles",
      displayName: "genomicProfiles",
      pluralDisplayName: "genomicProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "storageProfileRef5",
      displayName: "storageProfileRef5",
      pluralDisplayName: "storageProfileRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOrganismSpecimen = defineCreateObjectAction({
  objectType: objOrganismSpecimen,
  apiName: "register-organism-specimen",
  displayName: "Register Organism Specimen",
  description: "Registers a new biological specimen into the Itonami organism registry with taxonomic metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxonomicName: reqStr(),
    commonName: reqStr(),
    kingdom: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGenomicProfile = defineCreateObjectAction({
  objectType: objGenomicProfile,
  apiName: "update-genomic-profile",
  displayName: "Update Genomic Profile",
  description: "Updates sequencing metrics and quality scores for an existing genomic profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequencingMethod: reqStr(),
    coverageDepth: reqDbl(),
    assemblyQualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchivePersistenceRecord = defineCreateObjectAction({
  objectType: objPersistenceRecord,
  apiName: "archive-persistence-record",
  displayName: "Archive Persistence Record",
  description: "Marks a persistence record as archived and transitions it out of active storage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storageProfileId: reqStr(),
    operationType: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRuntimeEnvironment = defineCreateObjectAction({
  objectType: objRuntimeEnvironment,
  apiName: "activate-runtime-environment",
  displayName: "Activate Runtime Environment",
  description: "Activates a runtime environment and triggers an initial health check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    environmentName: reqStr(),
    pythonVersion: reqStr(),
    isHealthy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateRepositoryContract = defineCreateObjectAction({
  objectType: objRepositoryContract,
  apiName: "deprecate-repository-contract",
  displayName: "Deprecate Repository Contract",
  description: "Marks a repository contract as deprecated and schedules its retirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    version: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateStorageProfile = defineCreateObjectAction({
  objectType: objStorageProfile,
  apiName: "rotate-storage-profile",
  displayName: "Rotate Storage Profile",
  description: "Updates storage backend configuration and increments the profile version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backendType: reqStr(),
    retentionDays: reqInt(),
    compressionEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
