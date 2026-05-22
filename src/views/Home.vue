<template>
  <div>

    <!-- ================================= -->
    <!-- HERO SECTION -->
    <!-- ================================= -->
    <div class="relative h-screen w-full">

      <!-- BACKGROUND -->
      <div 
        class="absolute inset-0 bg-cover bg-center brightness-75"
        :style="`background-image: url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')`"
      ></div>

      <!-- HERO CONTENT -->
      <div class="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 z-10">

        <h2 class="text-4xl md:text-6xl font-bold drop-shadow-lg animate-fadeDown">
          Bienvenue sur <span class="text-green-400">AgroConnect</span>
        </h2>

        <p class="mt-4 text-lg md:text-2xl max-w-3xl animate-fadeUp leading-relaxed">
          La plateforme moderne qui connecte 
          <strong>Paysans</strong>, 
          <strong>Éleveurs</strong> 
          et <strong>Experts Agricoles</strong>
          pour améliorer les productions agricoles et animales.
        </p>

        <router-link
          :to="dashboardLink"
          class="mt-8 px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full text-xl font-semibold shadow-lg animate-pop transition-transform duration-300 hover:scale-105"
        >
          Accéder à mon tableau de bord
        </router-link>

      </div>
    </div>

    <!-- ================================= -->
    <!-- SECTION 1 : COMMENT ÇA MARCHE -->
    <!-- ================================= -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-6 text-center">

        <h2 class="text-3xl font-bold mb-4 text-gray-800">
          Comment fonctionne AgroConnect ?
        </h2>

        <p class="text-gray-600 mb-12">
          Une solution intelligente pour connecter agriculteurs, éleveurs et experts
        </p>

        <div class="grid grid-cols-1 md:grid-cols-5 gap-8">

          <!-- Étape 1 -->
          <div class="p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="text-green-600 text-4xl mb-4">📝</div>
            <h3 class="font-semibold text-lg mb-2">Inscription</h3>
            <p class="text-gray-600 text-sm">
              Créez un compte en tant que paysan, éleveur ou expert.
            </p>
          </div>

          <!-- Étape 2 -->
          <div class="p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="text-green-600 text-4xl mb-4">🌾</div>
            <h3 class="font-semibold text-lg mb-2">Agriculture</h3>
            <p class="text-gray-600 text-sm">
              Les paysans soumettent leurs problèmes agricoles.
            </p>
          </div>

          <!-- Étape 3 -->
          <div class="p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="text-green-600 text-4xl mb-4">🐄</div>
            <h3 class="font-semibold text-lg mb-2">Élevage</h3>
            <p class="text-gray-600 text-sm">
              Les éleveurs demandent des conseils pour leurs animaux.
            </p>
          </div>

          <!-- Étape 4 -->
          <div class="p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="text-green-600 text-4xl mb-4">👨‍🔬</div>
            <h3 class="font-semibold text-lg mb-2">Analyse</h3>
            <p class="text-gray-600 text-sm">
              Les experts proposent des solutions adaptées.
            </p>
          </div>

          <!-- Étape 5 -->
          <div class="p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="text-green-600 text-4xl mb-4">📈</div>
            <h3 class="font-semibold text-lg mb-2">Résultats</h3>
            <p class="text-gray-600 text-sm">
              Optimisez vos productions et vos rendements.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- ================================= -->
    <!-- SECTION 2 : PROFILS -->
    <!-- ================================= -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">

        <!-- TITRE -->
        <div class="text-center mb-14">
          <h2 class="text-3xl font-bold text-gray-800">
            Trois profils, une même mission
          </h2>
          <p class="text-gray-600 mt-2">
            AgroConnect accompagne tous les acteurs du monde agricole
          </p>
        </div>

        <!-- CARTES -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-10">

          <!-- ================= -->
          <!-- PAYSAN -->
          <!-- ================= -->
          <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div class="flex items-center mb-6">
              <div class="text-5xl mr-4">🌾</div>
              <h3 class="text-2xl font-semibold text-gray-800">Paysan</h3>
            </div>

            <ul class="space-y-4 text-gray-700">
              <li>✅ Poser des problèmes agricoles</li>
              <li>✅ Recevoir des conseils d’experts</li>
              <li>✅ Suivre ses consultations</li>
              <li>✅ Échanger avec les experts</li>
              <li>✅ Améliorer les récoltes</li>
            </ul>

            <router-link
              to="/register"
              class="inline-block mt-8 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
            >
              Je suis paysan
            </router-link>
          </div>

          <!-- ================= -->
          <!-- ÉLEVEUR -->
          <!-- ================= -->
          <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div class="flex items-center mb-6">
              <div class="text-5xl mr-4">🐄</div>
              <h3 class="text-2xl font-semibold text-gray-800">Éleveur</h3>
            </div>

            <ul class="space-y-4 text-gray-700">
              <li>✅ Obtenir des conseils vétérinaires</li>
              <li>✅ Gérer la santé des animaux</li>
              <li>✅ Optimiser la production animale</li>
              <li>✅ Échanger avec les experts</li>
              <li>✅ Réduire les pertes d’élevage</li>
            </ul>

            <router-link
              to="/register"
              class="inline-block mt-8 px-6 py-3 bg-yellow-600 text-white rounded-full hover:bg-yellow-700 transition"
            >
              Je suis éleveur
            </router-link>
          </div>

          <!-- ================= -->
          <!-- EXPERT -->
          <!-- ================= -->
          <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div class="flex items-center mb-6">
              <div class="text-5xl mr-4">👨‍🔬</div>
              <h3 class="text-2xl font-semibold text-gray-800">Expert Agricole</h3>
            </div>

            <ul class="space-y-4 text-gray-700">
              <li>✅ Aider les agriculteurs et éleveurs</li>
              <li>✅ Analyser des problèmes réels</li>
              <li>✅ Proposer des solutions efficaces</li>
              <li>✅ Suivre les consultations</li>
              <li>✅ Valoriser vos compétences</li>
            </ul>

            <router-link
              to="/register"
              class="inline-block mt-8 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
            >
              Je suis expert
            </router-link>
          </div>

        </div>
      </div>
    </section>

    <!-- ================================= -->
    <!-- SECTION 3 : STATISTIQUES -->
    <!-- ================================= -->
    <section class="py-20 bg-green-700 text-white">
      <div class="max-w-7xl mx-auto px-6">

        <div class="text-center mb-14">
          <h2 class="text-3xl font-bold">
            AgroConnect en chiffres
          </h2>
          <p class="mt-2 text-green-100">
            Une communauté agricole en pleine croissance
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">

          <!-- PAYSANS -->
          <div class="bg-green-600 rounded-xl p-8 shadow-lg hover:scale-105 transition">
            <div class="text-5xl mb-4">🌾</div>
            <h3 class="text-4xl font-extrabold">+500</h3>
            <p class="mt-2 text-lg text-green-100">
              Paysans inscrits
            </p>
          </div>

          <!-- ÉLEVEURS -->
          <div class="bg-green-600 rounded-xl p-8 shadow-lg hover:scale-105 transition">
            <div class="text-5xl mb-4">🐄</div>
            <h3 class="text-4xl font-extrabold">+300</h3>
            <p class="mt-2 text-lg text-green-100">
              Éleveurs inscrits
            </p>
          </div>

          <!-- EXPERTS -->
          <div class="bg-green-600 rounded-xl p-8 shadow-lg hover:scale-105 transition">
            <div class="text-5xl mb-4">👨‍🔬</div>
            <h3 class="text-4xl font-extrabold">+120</h3>
            <p class="mt-2 text-lg text-green-100">
              Experts agricoles
            </p>
          </div>

          <!-- CONSULTATIONS -->
          <div class="bg-green-600 rounded-xl p-8 shadow-lg hover:scale-105 transition">
            <div class="text-5xl mb-4">📊</div>
            <h3 class="text-4xl font-extrabold">+1 200</h3>
            <p class="mt-2 text-lg text-green-100">
              Consultations réalisées
            </p>
          </div>

        </div>

      </div>
    </section>

    <!-- ================================= -->
    <!-- SECTION CTA -->
    <!-- ================================= -->
    <section class="py-24 bg-gradient-to-r from-green-600 to-green-800 text-white">
      <div class="max-w-4xl mx-auto px-6 text-center">

        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Rejoignez la communauté AgroConnect
        </h2>

        <p class="text-lg md:text-xl text-green-100 mb-10 leading-relaxed">
          Que vous soyez <strong>Paysan</strong>, 
          <strong>Éleveur</strong> 
          ou <strong>Expert Agricole</strong>,  
          AgroConnect vous aide à améliorer vos activités rapidement et efficacement.
        </p>

        <div class="flex flex-col md:flex-row justify-center gap-6">

          <!-- INSCRIPTION -->
          <router-link
            to="/register"
            class="px-10 py-4 bg-white text-green-700 font-semibold text-lg rounded-full shadow-lg hover:bg-green-100 transition transform hover:scale-105"
          >
            🚀 Créer un compte
          </router-link>

          <!-- CONNEXION -->
          <router-link
            to="/login"
            class="px-10 py-4 border-2 border-white text-white font-semibold text-lg rounded-full hover:bg-white hover:text-green-700 transition transform hover:scale-105"
          >
            🔐 Se connecter
          </router-link>

        </div>

      </div>
    </section>

    <!-- ================================= -->
    <!-- FOOTER -->
    <!-- ================================= -->
    <footer class="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-6">

        <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          <!-- LOGO -->
          <div>
            <h3 class="text-2xl font-bold text-green-400 mb-4">
              AgroConnect
            </h3>
            <p class="text-sm leading-relaxed text-gray-400">
              AgroConnect connecte les 
              <strong>Paysans</strong>, 
              <strong>Éleveurs</strong> 
              et <strong>Experts Agricoles</strong>
              pour améliorer les productions agricoles et animales.
            </p>
          </div>

          <!-- NAVIGATION -->
          <div>
            <h4 class="font-semibold text-white mb-4">Navigation</h4>
            <ul class="space-y-2 text-sm">
              <li><router-link to="/" class="hover:text-green-400">Accueil</router-link></li>
              <li><router-link to="/login" class="hover:text-green-400">Connexion</router-link></li>
              <li><router-link to="/register" class="hover:text-green-400">Inscription</router-link></li>
              <li><router-link to="/consultations" class="hover:text-green-400">Consultations</router-link></li>
            </ul>
          </div>

          <!-- RÔLES -->
          <div>
            <h4 class="font-semibold text-white mb-4">Pour qui ?</h4>
            <ul class="space-y-2 text-sm">
              <li>🌾 Paysans</li>
              <li>🐄 Éleveurs</li>
              <li>👨‍🔬 Experts Agricoles</li>
              <li>🏢 Coopératives</li>
            </ul>
          </div>

          <!-- CONTACT -->
          <div>
            <h4 class="font-semibold text-white mb-4">Contact</h4>
            <ul class="space-y-3 text-sm">
              <li>📍 Togo - Lomé - Maritime</li>
              <li>📧 contact@agroconnect.com</li>
              <li>📞 +228 70 34 44 04</li>
            </ul>

            <div class="flex gap-4 mt-4 text-xl">
              <a href="#" class="hover:text-green-400">🌐</a>
              <a href="#" class="hover:text-green-400">📘</a>
              <a href="#" class="hover:text-green-400">🐦</a>
              <a href="#" class="hover:text-green-400">📸</a>
            </div>
          </div>

        </div>

        <!-- BOTTOM FOOTER -->
        <div class="border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {{ new Date().getFullYear() }} AgroConnect. Tous droits réservés.
        </div>

      </div>
    </footer>

  </div>
</template>

<script setup>
import { computed } from "vue"
import { useAuthStore } from "@/store/auth"

const auth = useAuthStore()

// 🔥 Redirection intelligente selon rôle
const dashboardLink = computed(() => {
  if (!auth.isAuthenticated) return "/login"

  if (auth.user?.role === "expert") {
    return "/expert/dashboard"
  }

  if (auth.user?.role === "eleveur") {
    return "/eleveur/dashboard"
  }

  return "/paysan/dashboard"
})
</script>

<style>
/* Fade depuis le haut */
@keyframes fadeDown {
  0% {
    opacity: 0;
    transform: translateY(-25px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeDown {
  animation: fadeDown 1s ease-out;
}

/* Fade depuis le bas */
@keyframes fadeUp {
  0% {
    opacity: 0;
    transform: translateY(25px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeUp {
  animation: fadeUp 1.3s ease-out;
}

/* Pop */
@keyframes pop {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-pop {
  animation: pop 1.6s ease-out;
}
</style>