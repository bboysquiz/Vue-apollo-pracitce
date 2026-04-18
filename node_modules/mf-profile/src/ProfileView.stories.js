import ProfileView from './ProfileView.vue';

export default {
    title: 'Profile/ProfileView',
    component: ProfileView,
    args: {
        user: {
            name: 'Nikita',
            email: 'nikita@example.com',
            role: 'Frontend Developer',
        },
        loading: false,
        error: '',
    },
};

export const Default = {};

export const Loading = {
  args: {
    user: null,
    loading: true,
  },
};

export const Empty = {
  args: {
    user: null,
    loading: false,
    error: '',
  },
};

export const Error = {
  args: {
    user: null,
    loading: false,
    error: 'Failed to load profile',
  },
};