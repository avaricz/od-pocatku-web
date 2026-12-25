<template>
  <HeaderContainerRounded bg-image="/img/9309_org.jpg" title="Cvičení pro těhotné"
    description="Zdravý pohyb pro tělo, které se připravuje na porod." overlay>
    <template #button>
      <DefaultButton :href="reservationLink" label="Rezervace" icon="fa:calendar" pulse />
    </template>
  </HeaderContainerRounded>
  <SectionsContainer bg-color="bg-gray-50">
    <div class="flex flex-1 flex-col lg:flex-row gap-4 md:gap-0 w-full h-full">
      <div class="flex flex-1 items-center justify-center p-4">
        <NuxtImg src="img/9320_org.jpg" width="400px" height="400px" class="rounded-full" densities="1x"
          sizes="400px" format="webp" quality="100" />
      </div>
      <div class="
              flex flex-col flex-1
              items-center md:items-start justify-center
              p-4 md:p-8
              text-center lg:text-left">
        <h2>Těhotenské cvičení</h2>
        <p class="highlighted-text">
          <span>Usnadni si to.</span> Zůstaň v kondici až do porodu. Smysluplné cvičení je přizpůsobené
          <span>specifickým potřebám těhotných žen</span>. Propojujeme <span>funkční posilování</span>,
          <span>mobilitu</span>, <span>dechová cvičení</span> a <span>relaxaci</span> s cílem podpořit zdravé
          fungování těla v těhotenství i jeho <span>přípravu na porod</span>.
        </p>
      </div>
    </div>
  </SectionsContainer>
  <SectionsContainer bg-color="bg-gray-100">
    <div class="flex flex-col items-center p-4">
      <CardsPanelSimple :content="cards" />
    </div>
  </SectionsContainer>
  <SectionsContainer>
    <div class="flex flex-col items-center p-4 gap-12">
      <p class="text-center max-w-[800px] highlighted-text">
        Cvičení probíhá v <span>malé skupince žen</span> s důrazem na <span>individuální potřeby</span>. Kurz je
        <span>otevřený</span> – přijď kdykoliv.
      </p>
      <h2 class="text-center">Přihlas se na lekci zde</h2>

      <DefaultButton :href="reservationLink" label="Rezervace" icon="fa:calendar" pulse />

      <div class="flex flex-col lg:flex-row max-w-[400px] lg:max-w-none lg:max-h-[400px] gap-4">
        <div class="flex rounded-xl overflow-hidden" v-for="img in images" :key="img.src">
          <NuxtImg :src="img.src" class="w-full object-cover object-center" alt="" densities="1x" sizes="sm:100vw"
            format="webp" quality="90" />
        </div>
      </div>
    </div>
  </SectionsContainer>
</template>

<script setup>
import DefaultButton from '~/components/buttons/DefaultButton.vue';

const reservationLink = "https://studio-od-pocatku.reservio.com/";

const images = ref([
  { src: "img/cviceni-pro-tehotne-1.png" },
  { src: "img/cviceni-pro-tehotne-2.jpeg" },
  { src: "img/cviceni-pro-tehotne-3.png" },
])

const cards = [
  {
    title: "Co Ti cvičení přinese?",
    description: [
      "udržení fyzické kondice a svalové síly",
      "podporu zdravého držení těla",
      "zmírnění bolestí zad a svalového napětí",
      "udržení mobility páteře, pánve a kyčlí",
      "funkční dýchání a vědomou práci s pánevním dnem",
      "lepší vnímání vlastního těla",
      "fyzickou přípravu na porod a následnou regeneraci",
    ]
  },
];
</script>
