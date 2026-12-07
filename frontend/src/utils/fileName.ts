export function projectFileName(projectName: string): string {
  const name = projectName.trim().replace(/[/\\:*?"<>|]/g, "-");

  return `${name}.jvms.json`;
}
