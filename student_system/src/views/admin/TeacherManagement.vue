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
        <router-link to="/admin/dashboard" class="link-item">
          <span class="link-icon">📊</span> <span class="link-text">Dashboard</span>
        </router-link>
        <router-link to="/admin/students" class="link-item">
          <span class="link-icon">🧑‍🎓</span> <span class="link-text">គ្រប់គ្រងសិស្ស</span>
        </router-link>
        <router-link to="/admin/teachers" class="link-item active">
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
          <h1>គ្រប់គ្រងទិន្នន័យលោកគ្រូ-អ្នកគ្រូ</h1>
          <p class="subtitle">គ្រប់គ្រងព័ត៌មាន និងប្រវត្តិរូបសង្ខេបរបស់បុគ្គលិកសិក្សា</p>
        </div>
      </header>

      <div class="dashboard-grid">
        <div class="neo-card">
          <h3>✨ បន្ថែមព័ត៌មានគ្រូថ្មី</h3>
          <p style="color: #64748b; font-size: 13px; margin-bottom: 20px;">សូមបំពេញព័ត៌មានខាងក្រោម</p>
          
          <form @submit.prevent="handleSubmit" class="neo-form">
            <div class="form-group">
              <label>ឈ្មោះពេញរបស់លោកគ្រូ-អ្នកគ្រូ</label>
              <input v-model="teacherForm.name" type="text" placeholder="ឧ. កែវ មុនី" required />
            </div>
            <div class="form-group">
              <label>ជំនាញបង្រៀន (Subject)</label>
              <input v-model="teacherForm.subject" type="text" placeholder="ឧ. គណិតវិទ្យា ឬ ព័ត៌មានវិទ្យា" required />
            </div>
            <button type="submit" class="neo-btn-submit">រក្សាទុកចូលប្រព័ន្ធ</button>
          </form>
        </div>

        <div class="neo-card">
          <h3>📋 បញ្ជីឈ្មោះលោកគ្រូ-អ្នកគ្រូ</h3>
          <p style="color: #64748b; font-size: 13px; margin-bottom: 20px;">ទិន្នន័យគ្រូបង្រៀនទាំងអស់</p>

          <div class="table-container">
            <table class="neo-table">
              <thead>
                <tr>
                  <th>ល.រ</th>
                  <th>ឈ្មោះគ្រូ</th>
                  <th>ជំនាញបង្រៀន</th>
                  <th>សកម្មភាព</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(teacher, index) in teachers" :key="teacher.id">
                  <td>{{ index + 1 }}</td>
                  <td class="font-bold">{{ teacher.name }}</td>
                  <td><span class="badge-class">{{ teacher.subject }}</span></td>
                  <td>
                    <button @click="deleteTeacher(teacher.id)" class="neo-mini-btn delete">លុប</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const teachers = ref([
  { id: 1, name: 'លោកគ្រូ វុទ្ធី', subject: 'Vue.js & Frontend' },
  { id: 2, name: 'អ្នកគ្រូ សុភា', subject: 'UI/UX Design' }
]);

const teacherForm = ref({ name: '', subject: '' });

const handleSubmit = () => {
  if (!teacherForm.value.name || !teacherForm.value.subject) return;
  teachers.value.push({ id: Date.now(), ...teacherForm.value });
  teacherForm.value = { name: '', subject: '' };
};

const deleteTeacher = (id) => {
  if (confirm('តើអ្នកពិតជាចង់លុបមែនទេ?')) {
    teachers.value = teachers.value.filter(t => t.id !== id);
  }
};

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
.neo-header { margin-bottom: 30px; }
.neo-header h1 { font-size: 26px; color: #ffffff; }
.subtitle { font-size: 14px; color: #94a3b8; margin-top: 6px; }
.dashboard-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 24px; }
.neo-card { background-color: #0e1320; border-radius: 20px; padding: 25px; border: 1px solid rgba(255, 255, 255, 0.02); }
.neo-card h3 { font-size: 18px; color: #fff; }
.neo-form { display: flex; flex-direction: column; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-group label { font-size: 13px; color: #94a3b8; }
.form-group input { background-color: #131a2a; border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 10px; padding: 12px 14px; color: #fff; font-family: 'Kantumruuy Pro', sans-serif; font-size: 14px; outline: none; }
.form-group input:focus { border-color: #00f2fe; }
.neo-btn-submit { background: #00f2fe; color: #000; border: none; padding: 14px; border-radius: 10px; cursor: pointer; font-family: 'Kantumruuy Pro', sans-serif; font-weight: 600; margin-top: 10px; }
.table-container { overflow-x: auto; }
.neo-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }
.neo-table th { padding: 12px; color: #94a3b8; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }
.neo-table td { padding: 14px 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.02); color: #cbd5e1; }
.font-bold { font-weight: 600; color: #fff !important; }
.badge-class { background: rgba(139, 92, 246, 0.1); color: #a78bfa; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; }
.neo-mini-btn.delete { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-family: 'Kantumruuy Pro', sans-serif; }
.neo-mini-btn.delete:hover { background: #ef4444; color: #fff; }
</style>