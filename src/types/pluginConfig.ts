export interface PluginConfig {
  cabalFile?: string;
  packageName: string;
  publishDocumentation?: boolean;
  versionPrefix?: string;
  useStack?: boolean;
}
