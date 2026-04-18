<template>
    <section>
        <h2>Stats</h2>

        <p v-if="loading">Loading stats...</p>
        <p v-else-if="error">Error: {{  error.message }}</p>

        <div v-else-if="stats">
            <p><strong>Posts:</strong> {{ stats.postsCount }}</p>
            <p><strong>Comments:</strong> {{ stats.commentsCount }}</p>
            <p><strong>Rating:</strong> {{ stats.rating }}</p>
        </div>
    </section>
</template>
<script setup>
import { computed } from 'vue'
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const STATS_QUERY = gql`
    query GetStats {
        stats {
            postsCount
            commentsCount
            rating
        }
    }
`;

const { result, loading, error } = useQuery(STATS_QUERY);

const stats = computed(() => result.value?.stats ?? null)
</script>
