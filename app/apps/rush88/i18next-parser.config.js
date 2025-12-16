module.exports = {
  defaultNamespace: 'common',
  output: 'src/libs/locales/$LOCALE/$NAMESPACE.json',
  defaultValue: (_locale, _namespace, key) => `T: ${key}`,
  keepRemoved: false,
  locales: ['en', 'nl'],
  sort: true,
  createOldCatalogs: false,
};
