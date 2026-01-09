<template>
  <main class="page-wrapper">
    <header class="page-header">
      <h2>Registro de Integrantes</h2>
      <p>Preencha os dados para cadastrar</p>
    </header>

    <!-- NOVO CONTAINER -->
    <section class="content-grid">
      <form class="register-card" @submit.prevent="cadastrarUsuario">
        <div class="field-group">
          <label>Nome completo</label>
          <input type="text" v-model="nome" required />
        </div>

        <div class="field-group">
          <label>Matrícula</label>
          <input
            type="text"
            v-model="matricula"
            inputmode="numeric"
            minlength="6"
            maxlength="6"
            @input="apenasNumeros"
            required
          />
        </div>

        <div class="field-group">
          <label>Email</label>
          <input type="email" v-model="email" required />
        </div>

        <button type="submit" class="action-button">Registrar</button>

        <span class="feedback" v-if="resposta">
          {{ resposta }}
        </span>
      </form>

      <section class="list-section">
  <h3>Integrantes cadastrados</h3>

  <!-- CAMPO DE BUSCA -->
  <input
    type="text"
    v-model="busca"
    placeholder="Buscar por nome..."
    class="search-input"
  />

  <div
    class="user-card"
    v-for="usuario in usuariosFiltrados"
    :key="usuario.matricula">
    <strong>{{ usuario.nome }}</strong>
    <span>{{ usuario.email }}</span>
    <small>Matrícula: {{ usuario.matricula }}</small>
  </div>
</section>
    </section>
  </main>
</template>


<script setup>
import { ref, onMounted, computed } from "vue";
import usuarios from "@/service/usuarios";

const nome = ref("");
const email = ref("");
const matricula = ref("");
const resposta = ref("");
const usuariosArray = ref([]);

/* NOVO */
const busca = ref("");

async function cadastrarUsuario() {
  const payload = {
    nome: nome.value,
    email: email.value,
    matricula: matricula.value,
  };

  const response = await usuarios.cadastrarUsuario(payload);

  if (response.status === 201) {
    resposta.value = "Cadastro realizado com sucesso!";
    setTimeout(() => (resposta.value = ""), 3000);
    await buscarUsuarios();
  }
}

async function buscarUsuarios() {
  const response = await usuarios.buscarUsuarios();
  if (response.status === 200) {
    usuariosArray.value = response.data;
  }
}

function apenasNumeros() {
  matricula.value = matricula.value.replace(/\D/g, "");
}

/* FILTRO POR NOME */
const usuariosFiltrados = computed(() => {
  if (!busca.value) return usuariosArray.value;

  return usuariosArray.value.filter((usuario) =>
    usuario.nome.toLowerCase().includes(busca.value.toLowerCase())
  );
});

onMounted(buscarUsuarios);
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  padding: 40px 20px;
  background: radial-gradient(circle at top, #1e293b, #020617);
  font-family: "Inter", sans-serif;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.page-header {
  text-align: center;
  color: #e5e7eb;
}

.page-header h2 {
  margin-bottom: 6px;
}

.register-card {
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 14px;
  padding: 28px;
  width: 100%;
  max-width: 420px;

  display: flex;
  flex-direction: column;
  gap: 16px;

  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.field-group label {
  font-size: 13px;
  color: #94a3b8;
}

.field-group input {
  background: #020617;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 10px;
  color: #e5e7eb;
  outline: none;
}

.field-group input:focus {
  border-color: #38bdf8;
}

.action-button {
  margin-top: 10px;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #38bdf8, #0ea5e9);
  color: #020617;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

.action-button:hover {
  transform: scale(1.03);
  opacity: 0.9;
}

.feedback {
  text-align: center;
  font-size: 14px;
  color: #22c55e;
}

.list-section {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.list-section h3 {
  color: #e5e7eb;
  text-align: center;
}

.user-card {
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 14px;

  display: flex;
  flex-direction: column;
  gap: 4px;

  color: #e5e7eb;
}

.user-card span {
  font-size: 14px;
  color: #94a3b8;
}

.user-card small {
  font-size: 12px;
  color: #64748b;
}
.content-grid {
  width: 100%;
  max-width: 950px;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: flex-start;
}
@media (max-width: 768px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}
.search-input {
  background: #020617;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 10px;
  color: #e5e7eb;
  outline: none;
}

.search-input::placeholder {
  color: #64748b;
}

.search-input:focus {
  border-color: #38bdf8;
}



</style>
