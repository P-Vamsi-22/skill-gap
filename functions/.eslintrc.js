module.exports = {
  env: {
    es6: true,
    node: true,
  },
  parserOptions: {
    "ecmaVersion": 2020,
    "sourceType": "module",
  },
  extends: [
    "eslint:recommended",
  ],
  rules: {
    "no-restricted-globals": "off",
    "prefer-arrow-callback": "off",
    "linebreak-style": "off",
    "valid-jsdoc": "off",
    "object-curly-spacing": "off",
    "indent": "off",
    "comma-dangle": "off",
    "require-jsdoc": "off",
    "no-console": "off",
    "quotes": "off",
    "no-unused-vars": "off",
    "no-useless-catch": "off",
    "no-unreachable": "warn",
  },
  overrides: [
    {
      files: ["**/*.spec.*"],
      env: {
        mocha: true,
      },
      rules: {},
    },
  ],
  globals: {},
};
