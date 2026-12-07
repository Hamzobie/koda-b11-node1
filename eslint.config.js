import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { 
    files: ["*index.js"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { globals: globals.node },
    rules: {
      "no-unused-expressions" : "error",
      "semi": ["error","always"],
      "no-self-assign" : "warn",
      "curly" : "warn",
      "func-style" : "warn",
      "max-len": ["error",{"code":100}],
      "no-regex-spaces" : "error"
    } 
  },
]);
