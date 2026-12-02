const LOCAL_SEED_HOSTS = new Set(["localhost", "127.0.0.1"]);
const LOCAL_DATABASE_NAME = "pot";
const DEVELOPMENT_DATABASE_NAME = "pot_dev";
const PRODUCTION_DATABASE_NAME = "pot";
const RDS_HOST_SUFFIX = ".rds.amazonaws.com";

export type SeedTarget = {
  kind: "local" | "development-rds" | "production-rds";
  databaseName:
    typeof LOCAL_DATABASE_NAME | typeof DEVELOPMENT_DATABASE_NAME | typeof PRODUCTION_DATABASE_NAME;
  hostname: string;
};

type SeedTargetInput = {
  databaseUrl: string | undefined;
  potDevRdsHost: string | undefined;
  potDevSeedConfirmation: string | undefined;
  potProdRdsHost?: string;
  potProdSeedConfirmation?: string;
};

export function assertAllowedSeedTarget({
  databaseUrl,
  potDevRdsHost,
  potDevSeedConfirmation,
  potProdRdsHost,
  potProdSeedConfirmation,
}: SeedTargetInput): SeedTarget {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL이 설정되지 않았습니다.");
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(databaseUrl);
  } catch {
    throw new Error("DATABASE_URL 형식이 올바르지 않습니다.");
  }

  if (!["postgres:", "postgresql:"].includes(parsedUrl.protocol)) {
    throw new Error("PostgreSQL DATABASE_URL만 시딩에 사용할 수 있습니다.");
  }

  const forbiddenParams = ["host", "port", "database", "connectionString"];

  if (forbiddenParams.some((param) => parsedUrl.searchParams.has(param))) {
    throw new Error("DATABASE_URL의 접속 대상 변경 옵션은 사용할 수 없습니다.");
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const databaseName = decodeURIComponent(parsedUrl.pathname.slice(1));

  if (LOCAL_SEED_HOSTS.has(hostname)) {
    if (databaseName !== LOCAL_DATABASE_NAME) {
      throw new Error("로컬 시딩은 pot 데이터베이스에서만 실행할 수 있습니다.");
    }

    return {
      kind: "local",
      databaseName: LOCAL_DATABASE_NAME,
      hostname,
    };
  }

  if (databaseName === PRODUCTION_DATABASE_NAME) {
    if (!hostname.endsWith(RDS_HOST_SUFFIX)) {
      throw new Error("AWS RDS PostgreSQL 호스트가 아닌 운영 DB에는 시딩할 수 없습니다.");
    }

    const expectedRdsHost = potProdRdsHost?.trim().toLowerCase();

    if (!expectedRdsHost || expectedRdsHost !== hostname) {
      throw new Error("접속 호스트가 POT_PROD_RDS_HOST와 일치하지 않습니다.");
    }

    if (potProdSeedConfirmation !== PRODUCTION_DATABASE_NAME) {
      throw new Error("운영 RDS 시딩에는 POT_PROD_SEED_CONFIRMATION=pot이 필요합니다.");
    }

    return {
      kind: "production-rds",
      databaseName: PRODUCTION_DATABASE_NAME,
      hostname,
    };
  }

  if (databaseName !== DEVELOPMENT_DATABASE_NAME) {
    throw new Error("원격 시딩은 pot_dev 또는 승인된 pot 데이터베이스에서만 실행할 수 있습니다.");
  }

  if (!hostname.endsWith(RDS_HOST_SUFFIX)) {
    throw new Error("AWS RDS PostgreSQL 호스트가 아닌 원격 DB에는 시딩할 수 없습니다.");
  }

  const expectedRdsHost = potDevRdsHost?.trim().toLowerCase();

  if (!expectedRdsHost || expectedRdsHost !== hostname) {
    throw new Error("접속 호스트가 POT_DEV_RDS_HOST와 일치하지 않습니다.");
  }

  if (potDevSeedConfirmation !== DEVELOPMENT_DATABASE_NAME) {
    throw new Error("개발 RDS 시딩에는 POT_DEV_SEED_CONFIRMATION=pot_dev가 필요합니다.");
  }

  return {
    kind: "development-rds",
    databaseName: DEVELOPMENT_DATABASE_NAME,
    hostname,
  };
}
