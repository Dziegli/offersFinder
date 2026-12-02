export const log = (message: string): void => {
  const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19);
  console.log(`[${timestamp}] ${message}`);
};

export const errorLog = (message: string, error: unknown): void => {
  log(`${message}: ${error instanceof Error ? error.message : String(error)}`);
};
