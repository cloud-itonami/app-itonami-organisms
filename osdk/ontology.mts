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

export const objOrganismSpecimen = defineObject({
  apiName: "OrganismSpecimen",
  displayName: "Organism Specimen",
  pluralDisplayName: "Organism Specimens",
  description: "A registered biological specimen record within the Itonami organism repository, representing a unique biological entity under governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specimenName: str(),
    taxonomicClass: str(),
    collectionDate: ts(),
    isArchived: bool(),
    genomicDepth: dbl(),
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

export const objGenomicProfile = defineObject({
  apiName: "GenomicProfile",
  displayName: "Genomic Profile",
  pluralDisplayName: "Genomic Profiles",
  description: "Genomic sequencing and analysis profile associated with an organism specimen.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequencingMethod: str(),
    coverageDepth: dbl(),
    isVerified: bool(),
    lastUpdated: ts(),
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

export const objRuntimeEnvironment = defineObject({
  apiName: "RuntimeEnvironment",
  displayName: "Runtime Environment",
  pluralDisplayName: "Runtime Environments",
  description: "Activated runtime environment configuration governing organism processing and execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    environmentName: str(),
    activatedAt: ts(),
    isActive: bool(),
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

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "Storage configuration profile defining persistence and archival parameters for organism data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    storageTier: str(),
    capacityBytes: int(),
    isRotated: bool(),
    lastRotation: ts(),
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

export const objRepositoryContract = defineObject({
  apiName: "RepositoryContract",
  displayName: "Repository Contract",
  pluralDisplayName: "Repository Contracts",
  description: "Governance contract defining the scope, obligations, and lifecycle of a repository within the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    contractVersion: str(),
    isDeprecated: bool(),
    deprecatedAt: ts(),
    governanceLevel: int(),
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

export const objPersistenceRecord = defineObject({
  apiName: "PersistenceRecord",
  displayName: "Persistence Record",
  pluralDisplayName: "Persistence Records",
  description: "Record of data persistence operations and archival events for organism specimens and genomic profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    archivedAt: ts(),
    isArchived: bool(),
    checksumDigest: str(),
    retentionDays: int(),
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

export const linkSpecimenHasGenomicProfile = defineLink({
  apiName: "specimenHasGenomicProfile",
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

export const linkGenomicProfileRunsInEnvironment = defineLink({
  apiName: "genomicProfileRunsInEnvironment",
  one: {
    object: objGenomicProfile,
    metadata: {
      apiName: "runtimeEnvironments",
      displayName: "runtimeEnvironments",
      pluralDisplayName: "runtimeEnvironments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeEnvironment,
    metadata: {
      apiName: "genomicProfile",
      displayName: "genomicProfile",
      pluralDisplayName: "genomicProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuntimeEnvironmentUsesStorage = defineLink({
  apiName: "runtimeEnvironmentUsesStorage",
  one: {
    object: objRuntimeEnvironment,
    metadata: {
      apiName: "storageProfiles",
      displayName: "storageProfiles",
      pluralDisplayName: "storageProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "runtimeEnvironment",
      displayName: "runtimeEnvironment",
      pluralDisplayName: "runtimeEnvironment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryContractGovernsSpecimen = defineLink({
  apiName: "repositoryContractGovernsSpecimen",
  one: {
    object: objRepositoryContract,
    metadata: {
      apiName: "specimens",
      displayName: "specimens",
      pluralDisplayName: "specimens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismSpecimen,
    metadata: {
      apiName: "repositoryContract",
      displayName: "repositoryContract",
      pluralDisplayName: "repositoryContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecimenHasPersistenceRecord = defineLink({
  apiName: "specimenHasPersistenceRecord",
  one: {
    object: objOrganismSpecimen,
    metadata: {
      apiName: "persistenceRecords",
      displayName: "persistenceRecords",
      pluralDisplayName: "persistenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersistenceRecord,
    metadata: {
      apiName: "specimen",
      displayName: "specimen",
      pluralDisplayName: "specimen",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiOrganismsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOrganismsGovernedRecords",
      displayName: "itonamiOrganismsGovernedRecords",
      pluralDisplayName: "itonamiOrganismsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismSpecimen,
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
  apiName: "itonamiOrganismsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOrganismsDomainItems",
      displayName: "itonamiOrganismsDomainItems",
      pluralDisplayName: "itonamiOrganismsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganismSpecimen,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterOrganismSpecimen = defineCreateObjectAction({
  objectType: objOrganismSpecimen,
  apiName: "register-organism-specimen",
  displayName: "Register Organism Specimen",
  description: "Registers a new biological specimen into the Itonami organism repository with taxonomic classification and collection metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specimenName: reqStr(),
    taxonomicClass: reqStr(),
    collectionDate: reqTs(),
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
  description: "Updates the sequencing method, coverage depth, and validation digest of an existing genomic profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequencingMethod: reqStr(),
    coverageDepth: reqDbl(),
    isVerified: reqBool(),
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
  description: "Activates a runtime environment with specified execution mode and egress posture settings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    environmentName: reqStr(),
    activatedAt: reqTs(),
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
  description: "Initiates a rotation of the storage profile to a new storage tier or capacity configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    storageTier: reqStr(),
    capacityBytes: reqInt(),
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
  description: "Marks a repository contract as deprecated and records the deprecation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    contractVersion: reqStr(),
    isDeprecated: reqBool(),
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
  description: "Archives a persistence record, computing the integrity checksum and setting the archival timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    archivedAt: reqTs(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
