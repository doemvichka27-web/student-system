<template>
  <div class="neo-dashboard">
    <aside class="neo-sidebar">
      <div class="sidebar-brand-area">
        <div class="brand-logo-gradient">E</div>
        <div>
          <h2>ETEC NEO</h2>
          <p>Management System</p>
        </div>
      </div>
      
      <div class="sidebar-separator">NAVIGATION</div>
      
      <nav class="sidebar-links">
        <router-link to="/admin/dashboard" class="link-item active">
          <span class="link-icon">📊</span> <span class="link-text">Dashboard</span>
        </router-link>
        <router-link to="/admin/students" class="link-item">
          <span class="link-icon">🧑‍🎓</span> <span class="link-text">គ្រប់គ្រងសិស្ស</span>
        </router-link>
        <router-link to="/admin/teachers" class="link-item">
          <span class="link-icon">🧑‍🏫</span> <span class="link-text">គ្រប់គ្រងគ្រូ</span>
        </router-link>
        <router-link to="/admin/payments" class="link-item">
          <span class="link-icon">💳</span> <span class="link-text">ការបង់ប្រាក់</span>
        </router-link>
      </nav>

      <div class="sidebar-user-bottom">
        <div class="user-meta">
          <div class="user-avatar-glow">A</div>
          <div class="user-detail">
            <h4>Admin User</h4>
            <span>Online</span>
          </div>
        </div>
        <button @click="handleLogout" class="neo-btn-logout">🚪 ចាកចេញ</button>
      </div>
    </aside>

    <main class="neo-main">
      <header class="neo-header">
        <div class="header-left">
          <h1>ផ្ទាំងគ្រប់គ្រងទូទៅ (Dashboard)</h1>
          <p class="subtitle">ទិន្នន័យសង្ខេប និងសកម្មភាពប្រចាំថ្ងៃរបស់សាលារៀន</p>
        </div>
      </header>

      <section class="neo-stats-section">
        <div class="glass-stat-card card-cyan">
          <div class="stat-circle">🧑‍🎓</div>
          <div class="stat-info">
            <p class="stat-label">សិស្សសរុបក្នុងប្រព័ន្ធ</p>
            <h3 class="stat-number">1,240 នាក់</h3>
          </div>
        </div>
        <div class="glass-stat-card card-purple">
          <div class="stat-circle">🧑‍🏫</div>
          <div class="stat-info">
            <p class="stat-label">លោកគ្រូ-អ្នកគ្រូ</p>
            <h3 class="stat-number">48 នាក់</h3>
          </div>
        </div>
        <div class="glass-stat-card card-emerald">
          <div class="stat-circle">💵</div>
          <div class="stat-info">
            <p class="stat-label">ចំណូលសរុបខែនេះ</p>
            <h3 class="stat-number">$3,450.00</h3>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const handleLogout = () => { router.push('/login'); };
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Kantumruuy+Pro:wght@400;500;600;700&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
.neo-dashboard { display: flex; min-height: 100vh; background-color: #090d16; font-family: 'Kantumruuy Pro', sans-serif; color: #f1f5f9; }
.neo-sidebar { width: 280px; background-color: #0e1320; padding: 30px 24px; display: flex; flex-direction: column; border-right: 1px solid rgba(255, 255, 255, 0.03); }
.sidebar-brand-area { display: flex; align-items: center; gap: 14px; margin-bottom: 35px; }
.brand-logo-gradient { width: 42px; height: 42px; background: linear-gradient(135deg, #00f2fe, #4facfe); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; color: #000; }
.sidebar-brand-area h2 { font-size: 18px; font-weight: 700; color: #ffffff; }
.sidebar-brand-area p { font-size: 11px; color: #94a3b8; }
.sidebar-separator { font-size: 11px; font-weight: 700; color: #475569; letter-spacing: 1.5px; margin-bottom: 15px; }
.sidebar-links { display: flex; flex-direction: column; gap: 8px; flex-grow: 1; }
.link-item { display: flex; align-items: center; gap: 14px; padding: 14px 16px; color: #94a3b8; text-decoration: none; border-radius: 12px; font-size: 15px; font-weight: 500; }
.link-item.active { background: linear-gradient(90deg, rgba(0, 242, 254, 0.15), transparent); color: #00f2fe; font-weight: 600; border-left: 3px solid #00f2fe; }
.sidebar-user-bottom { border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 20px; display: flex; flex-direction: column; gap: 15px; }
.user-meta { display: flex; align-items: center; gap: 12px; }
.user-avatar-glow { width: 38px; height: 38px; background-color: #00f2fe; color: #000; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.user-detail h4 { font-size: 14px; color: #fff; }
.user-detail span { font-size: 11px; color: #00f2fe; }
.neo-btn-logout { width: 100%; text-align: left; background: #1e293b; color: #cbd5e1; border: none; padding: 12px 16px; border-radius: 10px; cursor: pointer; font-family: 'Kantumruuy Pro', sans-serif; }
.neo-btn-logout:hover { background: #ef4444; color: #fff; }
.neo-main { flex-grow: 1; padding: 40px; width: calc(100% - 280px); }
.neo-header { margin-bottom: 40px; }
.neo-header h1 { font-size: 26px; color: #ffffff; }
.subtitle { font-size: 14px; color: #94a3b8; margin-top: 6px; }
.neo-stats-section { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.glass-stat-card { background: #0e1320; border-radius: 20px; padding: 24px; display: flex; align-items: center; gap: 20px; border: 1px solid rgba(255, 255, 255, 0.02); }
.stat-circle { width: 52px; height: 52px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 22px; }
.card-purple .stat-circle { background-color: rgba(139, 92, 246, 0.1); color: #8b5cf6; }
.card-cyan .stat-circle { background-color: rgba(6, 182, 212, 0.1); color: #06b6d4; }
.card-emerald .stat-circle { background-color: rgba(16, 185, 129, 0.1); color: #10b981; }
.stat-label { font-size: 14px; color: #94a3b8; }
.stat-number { font-size: 24px; font-weight: 700; color: #ffffff; margin-top: 6px; }
</style>