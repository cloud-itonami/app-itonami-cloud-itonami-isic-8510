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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8510 under ADR-2608130100 and ADR-0093.",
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

export const objGakuseiIntakeRecord = defineObject({
  apiName: "GakuseiIntakeRecord",
  displayName: "Student Intake Record",
  pluralDisplayName: "Student Intake Records",
  description: "A student enrollment record for a pre-primary or primary school, tracking admission eligibility, guardian consent, and jurisdictional compliance.",
  primaryKeyPropertyApiName: "gakuseiId",
  titlePropertyApiName: "gakuseiId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gakuseiId: str(),
    gakuseiMei: str(),
    gakuseiKikaku: str(),
    hoigoDoushi: bool(),
    shuushokushaId: str(),
    intakeTimestamp: ts(),
    shuzokuId: str(),
    safeguardingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKyoukanShinsaRecord = defineObject({
  apiName: "KyoukanShinsaRecord",
  displayName: "Staff Background-Check Screening",
  pluralDisplayName: "Staff Background-Check Screenings",
  description: "A background-check screening record for school staff, covering qualification verification, criminal-history screening, and safeguarding clearance.",
  primaryKeyPropertyApiName: "kyoukanId",
  titlePropertyApiName: "kyoukanId",
  implementsInterfaces: interfaceMapping,
  properties: {
    kyoukanId: str(),
    kyoukanMei: str(),
    shikakuLevel: str(),
    kibouShinsaTsuka: bool(),
    goyouStatus: bool(),
    shinsaTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShoukokuKenteiRecord = defineObject({
  apiName: "ShoukokuKenteiRecord",
  displayName: "Jurisdiction Assessment Record",
  pluralDisplayName: "Jurisdiction Assessment Records",
  description: "A jurisdictional compliance assessment for a school operator, verifying licensing, regulatory standing, and ISIC 8510 classification alignment.",
  primaryKeyPropertyApiName: "shoukokuId",
  titlePropertyApiName: "shoukokuId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shoukokuId: str(),
    shoukokuKubun: str(),
    kyokaBangou: str(),
    isicKubun: str(),
    goyouKyoka: bool(),
    kenteiTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShoukokuShuzokuRecord = defineObject({
  apiName: "ShoukokuShuzokuRecord",
  displayName: "Promotion Finalization Record",
  pluralDisplayName: "Promotion Finalization Records",
  description: "A student promotion record tracking grade advancement decisions, curriculum alignment, and safeguarding review completion.",
  primaryKeyPropertyApiName: "shuzokuId",
  titlePropertyApiName: "shuzokuId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shuzokuId: str(),
    gakuseiId: str(),
    genNenkyuu: int(),
    shoukokuNenkyuu: int(),
    goyouShoukoku: bool(),
    shuzokuTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeguardingKiroku = defineObject({
  apiName: "SafeguardingKiroku",
  displayName: "Safeguarding Record",
  pluralDisplayName: "Safeguarding Records",
  description: "A safeguarding incident or review record ensuring child protection compliance across the school's operations.",
  primaryKeyPropertyApiName: "safeguardingId",
  titlePropertyApiName: "safeguardingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    safeguardingId: str(),
    gakuseiId: str(),
    jijouKubun: str(),
    shinsuTsuu: int(),
    shoriStatus: bool(),
    kairoTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSchoolOperatorProfile = defineObject({
  apiName: "SchoolOperatorProfile",
  displayName: "School Operator Profile",
  pluralDisplayName: "School Operator Profiles",
  description: "The licensed school operator entity that governs intake, screening, promotion, and safeguarding workflows under ISIC 8510.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorMei: str(),
    shoukokuId: str(),
    isicKubun: str(),
    katsudouStatus: bool(),
    tourokuTimestamp: ts(),
    gakuseiId: str(),
    kyoukanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGakuseiIntakeBelongsToOperator = defineLink({
  apiName: "gakuseiIntakeBelongsToOperator",
  one: {
    object: objGakuseiIntakeRecord,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolOperatorProfile,
    metadata: {
      apiName: "operatorProfile",
      displayName: "operatorProfile",
      pluralDisplayName: "operatorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gakuseiId",
});

export const linkKyoukanShinsaBelongsToOperator = defineLink({
  apiName: "kyoukanShinsaBelongsToOperator",
  one: {
    object: objKyoukanShinsaRecord,
    metadata: {
      apiName: "shinsaRecords",
      displayName: "shinsaRecords",
      pluralDisplayName: "shinsaRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolOperatorProfile,
    metadata: {
      apiName: "operatorProfileRef2",
      displayName: "operatorProfileRef2",
      pluralDisplayName: "operatorProfileRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "kyoukanId",
});

export const linkShoukokuKenteiGovernsOperator = defineLink({
  apiName: "shoukokuKenteiGovernsOperator",
  one: {
    object: objShoukokuKenteiRecord,
    metadata: {
      apiName: "kenteiRecords",
      displayName: "kenteiRecords",
      pluralDisplayName: "kenteiRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchoolOperatorProfile,
    metadata: {
      apiName: "operatorProfileRef3",
      displayName: "operatorProfileRef3",
      pluralDisplayName: "operatorProfileRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shoukokuId",
});

export const linkShuzokuRecordReferencesIntake = defineLink({
  apiName: "shuzokuRecordReferencesIntake",
  one: {
    object: objShoukokuShuzokuRecord,
    metadata: {
      apiName: "shuzokuRecords",
      displayName: "shuzokuRecords",
      pluralDisplayName: "shuzokuRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGakuseiIntakeRecord,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shuzokuId",
});

export const linkSafeguardingRecordReferencesIntake = defineLink({
  apiName: "safeguardingRecordReferencesIntake",
  one: {
    object: objSafeguardingKiroku,
    metadata: {
      apiName: "safeguardingRecords",
      displayName: "safeguardingRecords",
      pluralDisplayName: "safeguardingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGakuseiIntakeRecord,
    metadata: {
      apiName: "intakeRecordRef5",
      displayName: "intakeRecordRef5",
      pluralDisplayName: "intakeRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "safeguardingId",
});

export const actionRegisterGakuseiIntake = defineCreateObjectAction({
  objectType: objGakuseiIntakeRecord,
  apiName: "register-gakusei-intake",
  displayName: "Register Student Intake",
  description: "Creates a new student intake record, validates guardian consent, and links the student to the school operator profile.",
  status: "active",
  parameterConfiguration: {
    gakuseiId: reqStr(),
    gakuseiMei: reqStr(),
    gakuseiKikaku: reqStr(),
    hoigoDoushi: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateKyoukanShinsa = defineCreateObjectAction({
  objectType: objKyoukanShinsaRecord,
  apiName: "initiate-kyoukan-shinsa",
  displayName: "Initiate Staff Background Check",
  description: "Opens a background-check screening for a staff member, triggering qualification verification and safeguarding clearance workflows.",
  status: "active",
  parameterConfiguration: {
    kyoukanId: reqStr(),
    kyoukanMei: reqStr(),
    shikakuLevel: reqStr(),
    kibouShinsaTsuka: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveShoukokuKentei = defineCreateObjectAction({
  objectType: objShoukokuKenteiRecord,
  apiName: "approve-shoukoku-kentei",
  displayName: "Approve Jurisdiction Assessment",
  description: "Finalizes a jurisdictional compliance assessment, confirming the operator's licensing and ISIC 8510 classification alignment.",
  status: "active",
  parameterConfiguration: {
    shoukokuId: reqStr(),
    shoukokuKubun: reqStr(),
    kyokaBangou: reqStr(),
    isicKubun: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeShuzokuPromotion = defineCreateObjectAction({
  objectType: objShoukokuShuzokuRecord,
  apiName: "finalize-shuzoku-promotion",
  displayName: "Finalize Student Promotion",
  description: "Completes the promotion decision for a student, verifying curriculum alignment and safeguarding review status before advancing grade.",
  status: "active",
  parameterConfiguration: {
    shuzokuId: reqStr(),
    gakuseiId: reqStr(),
    genNenkyuu: reqInt(),
    shoukokuNenkyuu: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafeguardingKiroku = defineCreateObjectAction({
  objectType: objSafeguardingKiroku,
  apiName: "resolve-safeguarding-kiroku",
  displayName: "Resolve Safeguarding Record",
  description: "Marks a safeguarding incident or review as resolved, closing the compliance loop and updating the student's safeguarding status.",
  status: "active",
  parameterConfiguration: {
    safeguardingId: reqStr(),
    gakuseiId: reqStr(),
    jijouKubun: reqStr(),
    shinsuTsuu: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
