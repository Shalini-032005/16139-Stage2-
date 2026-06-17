export function log(
  level,
  message
) {
  console.log(
    `[${level.toUpperCase()}] ${message}`
  );
}