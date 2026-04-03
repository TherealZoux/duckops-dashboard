<script setup>
import Button from 'primevue/button';
import ProgressBar from 'primevue/progressbar';
import Breadcrumb from '../../components/Breadcrumb.vue'
definePageMeta({
  layout: false
})


const items = ref([
    { label: 'Get Started', class: '' },
    { label: 'Setup', class:'text-white' }
]);
</script>


<template>


  <NuxtLayout name="on-boarding">
    <template #body>
      <section class="w-full flex flex-col justify-center p-26 gap-25">
        <div class="w-[70%] m-auto relative">
          <span class="absolute top-[-30px] left-0">Step 1 of 3</span>
          <span class="absolute top-[-30px] left-[97%]">35%</span>
          <ProgressBar :value="35" style="height: 7px;" :showValue="false" :pt="{
    value: { class: 'bg-[#2468FF]!' }
  }"  />
        </div>
        <section class="flex h-full gap-[5.5rem] md:flex-row flex-col-reverse">
          <div class="flex-1 h-full flex flex-col gap-4">
            <h1 class="text-[56px] w-[80%] font-bold">AI-Driven DevSecOps
              Intelligence</h1>
            <p class="text-[18px] text-[var(--color-muted)]">Seamlessly integrate security scanning into your CI/CD
              pipelines. Our autonomous agent identifies vulnerabilities,
              suggests fixes, and automates compliance checks before
              you merge.</p>
            <Button class="bg-[var(--color-primary)]! border-none! text-white! font-bold! w-fit px-6!" label="Next" icon="pi pi-arrow-right" iconPos="right" severity="info" />
          </div>
          <div class="flex-1 h-full justify-end flex">
            <img src="../../assets/Image 1.png" alt="" class="max-w-[100%] max-h-[80%]">
          </div>
        </section>
              <Button label="Skip" variant="text"  class="absolute! w-fit! top-[90%]! left-[90%] text-white! font-bold! hover:bg-[var(--color-background)]! " />

      </section>
    </template>
    <template #breadcrumb>
      <Breadcrumb :items="items"/>
    </template>
  </NuxtLayout>
</template>


<style  >
</style>
