import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objKamMemberOrganization = defineObject({
  apiName: "KamMemberOrganization",
  displayName: "KAM Member Organization",
  pluralDisplayName: "KAM Member Organizations",
  description: "A business or professional entity registered as a member of the Kenya Association of Manufacturers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    registrationNumber: str(),
    membershipTier: str(),
    membershipDate: ts(),
    annualDuesPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Self-Regulatory Rule",
  pluralDisplayName: "Industry Self-Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by KAM for its members.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEvent = defineObject({
  apiName: "ComplianceEvent",
  displayName: "Compliance Event",
  pluralDisplayName: "Compliance Events",
  description: "An observed compliance or non-compliance event against an industry rule by a member organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDate: ts(),
    eventSeverity: str(),
    complianceStatus: str(),
    resolutionDate: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a state change or action within the KAM compliance system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    ledgerHash: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamGovernanceBody = defineObject({
  apiName: "KamGovernanceBody",
  displayName: "KAM Governance Body",
  pluralDisplayName: "KAM Governance Bodys",
  description: "A committee or board within KAM responsible for rule-making, enforcement, or governance oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    bodyRole: str(),
    memberCount: int(),
    convenedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) sector code used to categorize member organizations and rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    sectorDescription: str(),
    iso3166Country: str(),
    linkedRuleCount: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberOrganizationHasRule = defineLink({
  apiName: "memberOrganizationHasRule",
  one: {
    object: objKamMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "governingOrganizations",
      displayName: "governingOrganizations",
      pluralDisplayName: "governingOrganizations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleHasComplianceEvent = defineLink({
  apiName: "ruleHasComplianceEvent",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceEventRecordedInLedger = defineLink({
  apiName: "complianceEventRecordedInLedger",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceEvent",
      displayName: "sourceEvent",
      pluralDisplayName: "sourceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceBodyOverseesRule = defineLink({
  apiName: "governanceBodyOverseesRule",
  one: {
    object: objKamGovernanceBody,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "overseeingBody",
      displayName: "overseeingBody",
      pluralDisplayName: "overseeingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIsicClassifiesMemberOrganization = defineLink({
  apiName: "isicClassifiesMemberOrganization",
  one: {
    object: objIsicClassification,
    metadata: {
      apiName: "classifiedMembers",
      displayName: "classifiedMembers",
      pluralDisplayName: "classifiedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamMemberOrganization,
    metadata: {
      apiName: "classificationRecord",
      displayName: "classificationRecord",
      pluralDisplayName: "classificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdmitMemberOrganization = defineCreateObjectAction({
  objectType: objKamMemberOrganization,
  apiName: "admit-member-organization",
  displayName: "Admit Member Organization",
  description: "Registers a new business or professional entity as a KAM member organization and creates the initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    registrationNumber: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "publish-industry-rule",
  displayName: "Publish Industry Rule",
  description: "Creates or updates a self-regulatory rule in the KAM catalog, incrementing the revision count and logging the change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "record-compliance-event",
  displayName: "Record Compliance Event",
  description: "Logs a compliance or non-compliance observation against a member organization's adherence to a specific industry rule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDate: reqTs(),
    eventSeverity: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "resolve-compliance-event",
  displayName: "Resolve Compliance Event",
  description: "Marks a compliance event as resolved, records the resolution date, and appends a resolution entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDate: reqTs(),
    eventSeverity: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendMemberOrganization = defineCreateObjectAction({
  objectType: objKamMemberOrganization,
  apiName: "suspend-member-organization",
  displayName: "Suspend Member Organization",
  description: "Suspends a member organization's active status due to repeated non-compliance, triggering governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organizationName: reqStr(),
    registrationNumber: reqStr(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "verify-audit-ledger-entry",
  displayName: "Verify Audit Ledger Entry",
  description: "Cryptographically verifies the integrity of an audit ledger entry and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
