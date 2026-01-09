import { createRouter, createWebHistory } from "vue-router";
import CadastroDeIntegrantes from "../views/cadastroDeIntegrantes.vue";

const routes = [
  {
    path: "/",
    name: "CadastroIntegrantes",
    component: CadastroDeIntegrantes,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
