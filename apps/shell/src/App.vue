<template>
    <main class="dashboard">
        <header class="hero">
            <p class="eyebrow">Vue 3 + Apollo + GraphQL + Module Federation</p>
            <h1>User Insights Dashboard</h1>
            <p class="subtitle">
                Shell assembles three remote widgets into one minimal page.
            </p>
        </header>

        <section class="grid">
            <div class="card card-profile">
                <ProfileWidget />
            </div>

            <div class="card card-stats">
                <StatsWidget />
            </div>

            <div class="card card-notes">
                <NotesWidget />
            </div>
        </section>
    </main>
</template>

<script setup>
import { defineAsyncComponent } from 'vue';

const ProfileWidget = defineAsyncComponent(() =>
    import('mf_profile/ProfileWidget')
);

const StatsWidget = defineAsyncComponent(() =>
    import('mf_stats/StatsWidget')
)
const NotesWidget = defineAsyncComponent(() =>
    import('mf_notes/NotesWidget')
)
</script>
<style scoped>
.dashboard {
  min-height: 100vh;
  padding: 32px 20px 48px;
  background:
    radial-gradient(circle at top left, #d7f0ff 0%, transparent 32%),
    radial-gradient(circle at top right, #ffe7cf 0%, transparent 28%),
    linear-gradient(180deg, #f5f9fc 0%, #eef3f8 100%);
  color: #1f2937;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.hero {
  max-width: 1100px;
  margin: 0 auto 24px;
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #2f6b8f;
}

.hero h1 {
  margin: 0 0 10px;
  font-size: 40px;
  line-height: 1.05;
}

.subtitle {
  margin: 0;
  max-width: 700px;
  color: #526273;
  font-size: 16px;
  line-height: 1.5;
}

.grid {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  gap: 18px;
  grid-template-columns: 320px 1fr;
  grid-template-areas:
    "profile stats"
    "notes notes";
}

.card {
  padding: 22px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.2);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(10px);
}

.card-profile {
  grid-area: profile;
}

.card-stats {
  grid-area: stats;
}

.card-notes {
  grid-area: notes;
}

.card :deep(section) {
  margin: 0;
}

.card :deep(h2) {
  margin: 0 0 14px;
  font-size: 22px;
  color: #0f172a;
}

.card :deep(p) {
  margin: 8px 0;
  line-height: 1.45;
}

.card :deep(ul) {
  margin: 14px 0;
  padding-left: 20px;
}

.card :deep(li) {
  margin-bottom: 8px;
}

.card :deep(input) {
  width: 100%;
  box-sizing: border-box;
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  outline: none;
  background: #fff;
}

.card :deep(input:focus) {
  border-color: #2f6b8f;
  box-shadow: 0 0 0 3px rgba(47, 107, 143, 0.12);
}

.card :deep(button) {
  margin-top: 12px;
  padding: 11px 16px;
  border: 0;
  border-radius: 12px;
  background: #2f6b8f;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.card :deep(button:disabled) {
  opacity: 0.65;
  cursor: not-allowed;
}

@media (max-width: 860px) {
  .hero h1 {
    font-size: 32px;
  }

  .grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      "profile"
      "stats"
      "notes";
  }
}
</style>