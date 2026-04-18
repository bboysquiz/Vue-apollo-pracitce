import { ApolloClient, createHttpLink, InMemoryCache } from '@apollo/client/core';

//link для сетевых запросов
const httpLink = createHttpLink({
  uri: 'http://localhost:4000/',
});

//cache
const cache = new InMemoryCache();

//создание экземпляра ApolloClient
export const apolloClient = new ApolloClient({
  link: httpLink,
  cache,
});