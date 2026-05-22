```vue
<template>

  <!-- NAVBAR -->
  <GlobalNavbar :solid="true" />

  <!-- DASHBOARD -->
  <div class="min-h-screen bg-gray-50 p-6 pt-28">

    <!-- HEADER -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">
        Dashboard Admin
      </h1>

      <p class="text-gray-600">
        Gestion globale de la plateforme
      </p>
    </div>

    <!-- le reste de ton code -->

    <!-- STATS -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">

      <div class="card">
        <p>Utilisateurs</p>
        <h2>{{ stats.users }}</h2>
      </div>

      <div class="card">
        <p>Experts</p>
        <h2>{{ stats.experts }}</h2>
      </div>

      <div class="card">
        <p>Éleveurs</p>
        <h2>{{ stats.eleveurs }}</h2>
      </div>

      <div class="card">
        <p>Paysans</p>
        <h2>{{ stats.paysans }}</h2>
      </div>

      <div class="card">
        <p>Modules</p>
        <h2>{{ stats.modules }}</h2>
      </div>

    </div>

    <!-- USERS -->
    <div class="bg-white rounded-xl shadow p-6 mb-8">

      <h2 class="text-xl font-semibold mb-4">
        Utilisateurs
      </h2>

      <table class="w-full text-left">

        <thead>
          <tr class="text-gray-500 text-sm">
            <th>Nom</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          <tr
            v-for="user in users.filter(u => u.role !== 'admin')"
            :key="user.id"
            class="border-t"
          >

            <td>{{ user.username }}</td>

            <td>{{ user.email }}</td>

            <td class="capitalize">
              {{ user.role }}
            </td>

            <!-- STATUS -->
            <td>

              <!-- SUSPENDU -->
              <span
                v-if="user.is_suspended"
                class="text-yellow-600 font-medium"
              >
                Suspendu
              </span>

              <!-- VALIDÉ -->
              <span
                v-else-if="user.is_verified"
                class="text-green-600 font-medium"
              >
                Validé
              </span>

              <!-- EN ATTENTE -->
              <span
                v-else
                class="text-red-600 font-medium"
              >
                En attente
              </span>

            </td>

            <!-- ACTIONS -->
            <td class="space-x-2">

              <!-- VALIDER -->
              <button
                v-if="!user.is_verified"
                @click="verifyUser(user.id)"
                class="btn-green"
              >
                Valider
              </button>

              <!-- SUSPENDRE -->
              <button
                v-if="!user.is_suspended"
                @click="suspendUser(user.id)"
                class="btn-yellow"
              >
                Suspendre
              </button>

              <!-- RÉACTIVER -->
              <button
                v-else
                @click="unsuspendUser(user.id)"
                class="btn-blue"
              >
                Réactiver
              </button>

              <!-- DELETE -->
              <button
                @click="deleteUser(user.id)"
                class="btn-red"
              >
                Supprimer
              </button>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

    <!-- MODULES -->
    <div class="bg-white rounded-xl shadow p-6 mb-8">

      <h2 class="text-xl font-semibold mb-4">
        Modules récents
      </h2>

      <div
        v-for="m in modules"
        :key="m.id"
        class="border-b py-3 flex justify-between"
      >

        <div>
          <p class="font-medium">
            {{ m.titre }}
          </p>

          <p class="text-sm text-gray-500">
            Par {{ m.expert?.username }}
          </p>
        </div>

        <button
          @click="deleteModule(m.id)"
          class="btn-red"
        >
          Supprimer
        </button>

      </div>

    </div>

    <!-- ACTIVITÉ -->
    <div class="bg-white rounded-xl shadow p-6">

      <h2 class="text-xl font-semibold mb-4">
        Activité récente
      </h2>

      <ul class="space-y-2 text-gray-600">

        <li
          v-for="a in activity"
          :key="a"
        >
          {{ a }}
        </li>

      </ul>

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import api from "@/api/axios"
import GlobalNavbar from "@/components/GlobalNavbar.vue"

const users = ref([])
const modules = ref([])

const stats = ref({
  users: 0,
  experts: 0,
  eleveurs: 0,
  paysans: 0,
  modules: 0,
})

const activity = ref([])

// ================= LOAD DATA =================
async function loadData() {

  try {

    // USERS
    const usersRes = await api.get("/users/")
    users.value = usersRes.data

    // MODULES
    const modulesRes = await api.get("/modules/")
    modules.value = modulesRes.data.slice(0, 5)

    // STATS
    const nonAdminUsers = usersRes.data.filter(u => u.role !== 'admin')
    stats.value.users = nonAdminUsers.length

    stats.value.experts =
      nonAdminUsers.filter(
        u => u.role === "expert"
      ).length

    stats.value.eleveurs =
      nonAdminUsers.filter(
        u => u.role === "eleveur"
      ).length

    stats.value.paysans =
      nonAdminUsers.filter(
        u => u.role === "paysan"
      ).length

    stats.value.modules =
      modulesRes.data.length

    // ACTIVITY
    activity.value = [
      "Nouveau module publié",
      "Nouvel utilisateur inscrit",
      "Consultation créée"
    ]

  } catch (err) {
    console.error(err)
  }
}

// ================= VERIFY USER =================
async function verifyUser(id) {

  try {

    await api.post(
      `/admin/users/${id}/verify/`
    )

    loadData()

  } catch (err) {
    console.error(err)
  }
}

// ================= SUSPEND USER =================
async function suspendUser(id) {

  if (!confirm("Suspendre cet utilisateur ?"))
    return

  try {

    await api.post(
      `/admin/users/${id}/suspend/`
    )

    loadData()

  } catch (err) {
    console.error(err)
  }
}

// ================= UNSUSPEND USER =================
async function unsuspendUser(id) {

  try {

    await api.post(
      `/admin/users/${id}/unsuspend/`
    )

    loadData()

  } catch (err) {
    console.error(err)
  }
}

// ================= DELETE USER =================
async function deleteUser(id) {

  if (!confirm("Supprimer cet utilisateur ?"))
    return

  try {

    await api.delete(
      `/admin/users/${id}/delete/`
    )

    loadData()

  } catch (err) {
    console.error(err)
  }
}

// ================= DELETE MODULE =================
async function deleteModule(id) {

  if (!confirm("Supprimer ce module ?"))
    return

  try {

    await api.delete(`/modules/${id}/`)

    loadData()

  } catch (err) {
    console.error(err)
  }
}

onMounted(loadData)
</script>

<style scoped>
.card {
  @apply bg-white p-6 rounded-xl shadow;
}

.card p {
  @apply text-gray-500;
}

.card h2 {
  @apply text-2xl font-bold;
}

.btn-green {
  @apply bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700;
}

.btn-red {
  @apply bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700;
}

.btn-yellow {
  @apply bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600;
}

.btn-blue {
  @apply bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700;
}
</style>
```
