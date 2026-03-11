const lintStagedConfig = {
  '*.{css,json,md}': ['prettier --write'],
  '*.{js,jsx,ts,tsx}': ['prettier --write', 'eslint --fix --max-warnings=0'],
};

export default lintStagedConfig;
