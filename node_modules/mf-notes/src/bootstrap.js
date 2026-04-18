import { createApp } from "vue";
import { DefaultApolloClient } from "@vue/apollo-composable";
import NotesWidget from "./NotesWidget.vue";
import { apolloClient } from 'shell/apolloClient';

const app = createApp(NotesWidget)

app.provide(DefaultApolloClient, apolloClient);
app.mount('#app');


