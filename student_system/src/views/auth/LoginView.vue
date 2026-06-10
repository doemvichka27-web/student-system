<template>
  <div class="login-wrapper">
    <div class="glow-blob"></div>

    <div class="login-container">
      <div class="glass-card">
        <div class="brand-header">
          <h1>ETEC <span class="highlight">NEO</span></h1>
          <p>Enterprise Management System</p>
        </div>

        <form @submit.prevent="handleLogin" class="modern-form">
          <div class="input-group">
            <input v-model="email" type="email" placeholder="Email Address" required />
          </div>
          <div class="input-group">
            <input v-model="password" type="password" placeholder="Password" required />
          </div>
          
          <button type="submit" class="submit-btn">
            <span>SIGN IN</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const email = ref('');
const password = ref('');
const router = useRouter();

const handleLogin = () => {
  // Logic ចូលប្រើប្រាស់
  router.push('/admin/dashboard');
};
</script>

<style scoped>
/* Main Wrapper */
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #05060b;
  position: relative;
  overflow: hidden;
}

/* Background Animated Glow */
.glow-blob {
  position: absolute;
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #00f2fe, #8b5cf6);
  filter: blur(150px);
  border-radius: 50%;
  opacity: 0.2;
}

/* Glass Card */
.glass-card {
  width: 100%;
  max-width: 420px;
  padding: 50px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  z-index: 1;
  text-align: center;
}

.brand-header h1 { font-size: 32px; color: #fff; letter-spacing: 2px; margin-bottom: 5px; }
.highlight { color: #00f2fe; text-shadow: 0 0 15px #00f2fe; }
.brand-header p { color: #64748b; font-size: 13px; margin-bottom: 30px; }

/* Input Fields */
.input-group { margin-bottom: 20px; }
.input-group input {
  width: 100%;
  padding: 16px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid #334155;
  border-radius: 15px;
  color: #fff;
  transition: 0.3s;
}
.input-group input:focus { border-color: #00f2fe; outline: none; box-shadow: 0 0 10px rgba(0, 242, 254, 0.2); }

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(90deg, #00f2fe, #4facfe);
  border: none;
  border-radius: 15px;
  color: #000;
  font-weight: 800;
  cursor: pointer;
  transition: 0.3s;
  text-transform: uppercase;
}
.submit-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0, 242, 254, 0.3); }
</style>