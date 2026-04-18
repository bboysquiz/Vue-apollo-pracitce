import { createApp } from 'vue';
import { DefaultApolloClient } from '@vue/apollo-composable';
import ProfileWidget from './ProfileWidget.vue';
import { apolloClient } from 'shell/apolloClient';

const app = createApp(ProfileWidget);

app.provide(DefaultApolloClient, apolloClient);
app.mount('#app');