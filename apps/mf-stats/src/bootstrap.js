import {createApp} from 'vue'
import { DefaultApolloClient } from '@vue/apollo-composable'
import StatsWidget from './StatsWidget.vue'
import { apolloClient } from 'shell/apolloClient'

const app = createApp(StatsWidget)

app.provide(DefaultApolloClient, apolloClient)
app.mount('#app')
