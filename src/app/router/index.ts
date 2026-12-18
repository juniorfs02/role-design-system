import { createRouter, createWebHistory } from 'vue-router'
import InicioPage from '../pages/InicioPage.vue'

// A tela inicial vem junto no bundle principal (é a primeira que aparece).
// As outras são carregadas só quando a pessoa entra nelas.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: InicioPage,
      meta: { titulo: 'Seus rolês' },
    },
    {
      path: '/novo',
      name: 'novo',
      component: () => import('../pages/CriarRolePage.vue'),
      meta: { titulo: 'Criar rolê' },
    },
    {
      path: '/role/:id',
      name: 'role',
      component: () => import('../pages/DetalhesRolePage.vue'),
      props: true,
    },
    {
      path: '/:caminho(.*)*',
      name: 'nao-encontrado',
      component: () => import('../pages/NaoEncontradoPage.vue'),
      meta: { titulo: 'Página não encontrada' },
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

// A página de detalhes troca o título sozinha, com o nome do rolê
router.afterEach((rota) => {
  if (rota.meta.titulo) document.title = `${rota.meta.titulo} · Rolê`
})

export default router
