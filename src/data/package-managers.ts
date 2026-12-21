// Supported package managers, as listed in the upstream README:
// https://github.com/hermetoproject/hermeto/blob/main/README.md#supported-package-managers
// Keep this list in sync with upstream; do not add entries that are not there.

export interface PackageManager {
  name: string;
  ecosystem: string;
  note?: string;
}

export const packageManagers: PackageManager[] = [
  { name: 'gomod', ecosystem: 'Go' },
  { name: 'maven', ecosystem: 'Java', note: 'Experimental' },
  { name: 'npm', ecosystem: 'JavaScript' },
  { name: 'pnpm', ecosystem: 'JavaScript' },
  { name: 'yarn', ecosystem: 'JavaScript', note: 'Classic and Berry' },
  { name: 'pip', ecosystem: 'Python' },
  { name: 'uv', ecosystem: 'Python' },
  { name: 'bundler', ecosystem: 'Ruby' },
  { name: 'cargo', ecosystem: 'Rust' },
  { name: 'rpm', ecosystem: 'Linux packages' },
  { name: 'generic', ecosystem: 'Arbitrary URLs' },
];
