import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user_info')) || null,
    token: localStorage.getItem('user_token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role || null, 
  },
  actions: {
    // បង្កើត Function Login ក្លែងក្លាយសម្រាប់តេស្តសិន
    async login(credentials) {
      return new Promise((resolve, reject) => {
        // កំណត់ថាបើវាយ username ណាដាក៏បាន ឱ្យតែ password គឺ '123456'
        if (credentials.password === '123456') {
          const mockUser = {
            username: credentials.username,
            role: 'admin' // ផ្ដល់សិទ្ធិជា admin តែម្ដង
          };
          const mockToken = 'mock-jwt-token-xyz123';

          this.token = mockToken;
          this.user = mockUser;

          // រក្សាទុកក្នុង Memory របស់ Browser
          localStorage.setItem('user_token', mockToken);
          localStorage.setItem('user_info', JSON.stringify(mockUser));

          resolve({ user: mockUser, token: mockToken });
        } else {
          // បើ password ខុសពី '123456' ឱ្យបរាជ័យ
          reject(new Error('Invalid credentials'));
        }
      });
    },
    // សម្រាប់ Log out ចេញពីប្រព័ន្ធ
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('user_token');
      localStorage.removeItem('user_info');
    }
  }
});