const config = {
  '*': 'oxfmt --no-error-on-unmatched-pattern',
  'Gemfile|*.{rb,ruby,ru,rake}': 'bin/rubocop --force-exclusion -a',
  '*.{js,jsx,ts,tsx}': 'eslint --fix',
  '*.{css,scss}': 'stylelint --fix',
  '*.haml': 'bin/haml-lint -a',
  '**/*.ts?(x)': () => 'yarn tsc -p tsconfig.json --noEmit',
  'app/javascript/**/*.{js,jsx,ts,tsx}': () => [
    `yarn i18n:extract`,
    'git diff --exit-code app/javascript/mastodon/locales/en.json',
  ],
  'config/locales/*.yml': (filenames) => {
    const targetLangs = ['en'];
    let validators = [];
    for (const filename of filenames) {
      const lang = filename
        .split('/')
        .pop()
        .replace(/\.[^.]+$/, '');
      if (targetLangs.includes(lang)) {
        validators.push(
          `bash -c '[[ $(yq ".${lang}.color_theme.yockow" "${filename}") = YOCKOW ]]'`,
        );
      }
    }
    return validators;
  },
};

module.exports = config;
