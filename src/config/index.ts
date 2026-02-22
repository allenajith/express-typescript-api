function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function parseNodeEnv(env: string): "development" | "production" | "test" {
  if (env === "development" || env === "production" || env === "test") {
    return env;
  }
  throw new Error(`Invalid NODE_ENV value: ${env}`);
}

const config = {
  port: Number(required(process.env.PORT, "PORT")),
  nodeEnv: parseNodeEnv(required(process.env.NODE_ENV, "NODE_ENV")),
};

export default config;