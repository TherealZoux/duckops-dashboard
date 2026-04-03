<template>
  <div class="w-full max-w-[30rem] text-center bg-card rounded-md border-1 border-border shadow-glow">
    <UCard class="bg-card text-muted" variant="solid">
    <template #header >
      <h1 class="text-2xl font-bold text-white my-2">Create your free account</h1>
      <p class="mb-6 mt-1">Join 10,000+ developers securing their pipelines.</p>
      <div >
        <form action="" class="w-full flex flex-col align-start justify-start gap-3">
          <label for="email" class="text-start">WORK EMAIL</label> 
          <input type="email" name="email" class="bg-background rounded p-2 border-1 border-border text-text" Placeholder="name@company.com" />
          <UButton class="justify-center p-3" trailing-icon="i-lucide-arrow-right">Get Started</UButton>
        </form>
          <USeparator label="OR CONTINUE WITH EMAIL" color="muted" class="my-6"/>
          <div class="flex flex-col gap-8">
            <UButton     variant="outline" class="justify-center">Sign up with GitLab</UButton>
            <UButton     variant="outline" class="justify-center" >Sign up with GitHub</UButton>
            <UButton variant="outline" color="neutral" class="bg-card border-muted justify-center">More</UButton>
          </div>
      </div>
    </template>

    <Placeholder class="h-32" />

    <template #footer>
      <Placeholder class="h-8" />
    </template>
  </UCard>
  </div>
</template>
