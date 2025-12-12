declare function requirePackageName(str: string): string | null;

declare namespace requirePackageName {
  function base(str: string): string | null;
}

export = requirePackageName;
