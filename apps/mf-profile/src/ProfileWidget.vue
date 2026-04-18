<template>
  <ProfileView
    :user="user"
    :loading="loading"
    :error="errorMessage"
  />
</template>

<script setup>
import { computed } from 'vue';
import { useQuery } from '@vue/apollo-composable';
import gql from 'graphql-tag';
import ProfileView from './ProfileView.vue';

const ME_QUERY = gql`
  query GetMe {
    me {
      id
      name
      email
      role
    }
  }
`;

const { result, loading, error } = useQuery(ME_QUERY);

const user = computed(() => result.value?.me ?? null);
const errorMessage = computed(() => error.value?.message ?? '');
</script>