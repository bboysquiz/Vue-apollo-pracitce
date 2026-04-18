import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

const user = {
  id: '1',
  name: 'Nikita',
  email: 'nikita@example.com',
  role: 'Frontend Developer',
};

const stats = {
  postsCount: 12,
  commentsCount: 34,
  rating: 4.8,
};


const notes = [
  { id: '1', text: 'Prefers concise UI with clear hierarchy' },
  { id: '2', text: 'Usually active in the evening' },
  { id: '3', text: 'Interested in Vue and GraphQL' },
];

const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
  }

  type Stats {
    postsCount: Int!
    commentsCount: Int!
    rating: Float!
  }

  type Note {
    id: ID!
    text: String!
  }

  type Query {
    me: User!
    stats: Stats!
    notes: [Note!]!
  }

  type Mutation {
    addNote(text: String!): Note!
  }
`;


const resolvers = {
  Query: {
    me: () => user,
    stats: () => stats,
    notes: () => notes,
  },
  Mutation: {
    addNote: (_, { text }) => {
      const newNote = {
        id: Date.now().toString(),
        text,
      };

      notes.unshift(newNote);
      return newNote;
    },
  },
};


const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});


console.log(`Server ready at ${url}`);