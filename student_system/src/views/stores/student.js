import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useStudentStore = defineStore('student', () => {
  // ទិន្នន័យសិស្ស
  const students = ref([
    { id: 1, name: 'សុខ ជា', class: '12A' },
    { id: 2, name: 'មករា', class: '11B' }
  ]);

  // មុខងារបន្ថែមសិស្ស
  const addStudent = (student) => {
    students.value.push({ id: Date.now(), ...student });
  };

  // មុខងារលុបសិស្ស
  const removeStudent = (id) => {
    students.value = students.value.filter(s => s.id !== id);
  };

  return { students, addStudent, removeStudent };
});