const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const webSrc = path.resolve(__dirname, "../src");

// Lessons, schemes, matching, progress rules and translations are shared with the website.
config.watchFolders = [
  path.join(webSrc, "lib"),
  path.join(webSrc, "data"),
  path.join(webSrc, "content"),
];
config.resolver.nodeModulesPaths = [path.join(__dirname, "node_modules")];
// Always use this app's own packages, even when the website's node_modules folder is present.
config.resolver.disableHierarchicalLookup = false;
config.resolver.extraNodeModules = { zod: path.join(__dirname, "node_modules/zod") };
const upstream = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, name, platform) => {
  const resolve = upstream ?? context.resolveRequest;
  if (name === "zod")
    return resolve(
      { ...context, originModulePath: path.join(__dirname, "package.json") },
      name,
      platform,
    );
  return resolve(context, name, platform);
};

module.exports = config;
