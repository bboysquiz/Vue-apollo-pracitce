<template>
  <section>
    <h2>Profile</h2>

    <p v-if="loading">Loading profile...</p>
    <p v-else-if="error">Error: {{ error }}</p>

    <div v-else-if="user">
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <p><strong>Role:</strong> {{ user.role }}</p>
    </div>

    <p v-else>No user data.</p>
  </section>
</template>
<script setup>
defineProps({
    user: {
        type: Object,
        default: null,
    },
    loading: {
        type: Boolean,
        default: false,
    },
    error: {
        type: String,
        default: '',
    },
});
</script>