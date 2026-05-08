import Fastify from 'fastify';
import mercurius from 'mercurius';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { readFileSync } from 'fs';
import { gql } from "graphql-tag";

const typeDefs = gql(readFileSync('./src/generated/schema.graphql', 'utf8'));

const app = Fastify();

try {
  const schema = buildSubgraphSchema({ typeDefs });

  app.register(mercurius, {
    schema,
  });

  app.listen({ port: 3000 }).then(() => {
    console.log("Server started");
  });
} catch (err) {
  console.error("--- CRASH REPRODUCED ---");
  console.error(err);
  process.exit(1);
}