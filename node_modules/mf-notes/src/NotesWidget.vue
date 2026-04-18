<template>
    <section>
        <h2>Notes</h2>

        <p v-if="loading">Loading notes...</p>
        <p v-else-if="error">Error: {{ error.message }}</p>

        <template v-else>
            <p v-if="notes.length === 0">No notes yet.</p>

            <ul v-else>
                <li v-for="note in notes" :key="note.id">
                    {{ note.text }}
                </li>
            </ul>

            <input v-model="newNoteText" type="text" placeholder="Write a note" @keyup.enter="submitNote" />

            <button type="button" @click="submitNote" :disabled="adding">
                {{ adding ? 'Adding...' : 'Add note' }}
            </button>

            <p v-if="addNoteError">Error: {{ addNoteError.message }}</p>
        </template>
    </section>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useMutation, useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const NOTES_QUERY = gql`
    query GetNotes {
        notes {
            id
            text
        }
    }
`;

const ADD_NOTE_MUTATION = gql`
    mutation AddNote($text: String!) {
        addNote(text: $text) {
            id
            text
        }
    }
`;

const newNoteText = ref('');

const { result, loading, error, refetch } = useQuery(NOTES_QUERY);

const {
    mutate: addNote,
    loading: adding,
    error: addNoteError,
} = useMutation(ADD_NOTE_MUTATION)

const notes = computed(() => result.value?.notes ?? []);

const submitNote = async () => {
    const text = newNoteText.value.trim()

    if (!text) {
        return
    }

    await addNote({ text })
    newNoteText.value = '';
    await refetch()
}
</script>