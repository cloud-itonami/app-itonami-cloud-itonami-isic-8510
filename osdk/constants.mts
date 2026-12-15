export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8510" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-851-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic8510preprimaryprimaryeducation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8510" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pre-primary & Primary Education Actor" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8510 — pre-primary and primary education school operations covering student intake, jurisdiction assessment, staff screening, promotion finalization, and safeguarding records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-8510-pre-primary-primary-education-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GakuseiIntakeRecord": "gakuseiId",
  "KyoukanShinsaRecord": "kyoukanId",
  "ShoukokuKenteiRecord": "shoukokuId",
  "ShoukokuShuzokuRecord": "shuzokuId",
  "SafeguardingKiroku": "safeguardingId",
  "SchoolOperatorProfile": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "register-gakusei-intake": {
    "objectType": "GakuseiIntakeRecord",
    "primaryKey": "gakuseiId"
  },
  "initiate-kyoukan-shinsa": {
    "objectType": "KyoukanShinsaRecord",
    "primaryKey": "kyoukanId"
  },
  "approve-shoukoku-kentei": {
    "objectType": "ShoukokuKenteiRecord",
    "primaryKey": "shoukokuId"
  },
  "finalize-shuzoku-promotion": {
    "objectType": "ShoukokuShuzokuRecord",
    "primaryKey": "shuzokuId"
  },
  "resolve-safeguarding-kiroku": {
    "objectType": "SafeguardingKiroku",
    "primaryKey": "safeguardingId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
