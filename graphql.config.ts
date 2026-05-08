import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {

  config: {
    federation: true,
  },
  schema: './schema.graphql', 
  generates: {
    './src/generated/graphql.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
    },
    './src/generated/schema.graphql': {
      plugins: ['schema-ast'],
      config: {
        includeDirectives: true,
      },
    },
  },
};

export default config;