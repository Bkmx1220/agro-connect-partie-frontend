<template>
  <div class="min-h-screen bg-gray-50">

    <!-- NAVBAR -->
    <GlobalNavbar :solid="true" />

    <!-- HERO -->
    <section class="pt-32 pb-16 px-6 text-center bg-green-700 text-white">
      <h1 class="text-5xl font-bold mb-4">
        Contactez-nous
      </h1>

      <p class="text-lg max-w-2xl mx-auto">
        Une question, une suggestion ou besoin d’assistance ?
        Notre équipe AgroConnect est disponible pour vous aider.
      </p>
    </section>

    <!-- CONTACT CONTENT -->
    <section class="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12">

      <!-- FORMULAIRE -->
      <div class="bg-white shadow-lg rounded-2xl p-8">

        <h2 class="text-2xl font-bold text-gray-800 mb-6">
          Envoyer un message
        </h2>

        <form @submit.prevent="sendMessage" class="space-y-5">

          <!-- NOM -->
          <div>
            <label class="block mb-2 text-gray-700 font-medium">
              Nom complet
            </label>

            <input
              v-model="form.name"
              type="text"
              placeholder="Votre nom"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <!-- EMAIL -->
          <div>
            <label class="block mb-2 text-gray-700 font-medium">
              Adresse email
            </label>

            <input
              v-model="form.email"
              type="email"
              placeholder="exemple@gmail.com"
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            />
          </div>

          <!-- MESSAGE -->
          <div>
            <label class="block mb-2 text-gray-700 font-medium">
              Message
            </label>

            <textarea
              v-model="form.message"
              rows="6"
              placeholder="Votre message..."
              class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>
          </div>

          <!-- BUTTON -->
          <button
            type="submit"
            class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 duration-300"
          >
            Envoyer le message
          </button>

        </form>

      </div>

      <!-- INFOS -->
      <div class="space-y-8">

        <div class="bg-white shadow-lg rounded-2xl p-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">
            Informations
          </h2>

          <div class="space-y-4 text-gray-600">

            <p>
              📍 Lomé, Togo
            </p>

            <p>
              📞 +228 90 00 00 00
            </p>

            <p>
              ✉️ contact@agroconnect.com
            </p>

          </div>
        </div>

        <!-- HORAIRES -->
        <div class="bg-white shadow-lg rounded-2xl p-8">

          <h2 class="text-2xl font-bold text-gray-800 mb-4">
            Horaires
          </h2>

          <div class="space-y-2 text-gray-600">

            <p>
              Lundi - Vendredi :
              08h00 - 18h00
            </p>

            <p>
              Samedi :
              09h00 - 14h00
            </p>

            <p>
              Dimanche :
              Fermé
            </p>

          </div>

        </div>

      </div>

    </section>

  </div>
</template>

<script setup>
import { reactive } from "vue"
import GlobalNavbar from "@/components/GlobalNavbar.vue"

const form = reactive({
  name: "",
  email: "",
  message: "",
})

const sendMessage = () => {

  alert("Message envoyé avec succès !")

  form.name = ""
  form.email = ""
  form.message = ""
}
</script>

<style scoped>
</style>