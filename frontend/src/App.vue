<script setup lang="ts">
import { RouterView } from 'vue-router'
import AlertContainer from './components/alert/AlertContainer.vue'
import LoadingOverlay from './components/alert/LoadingOverlay.vue'
</script>

<template>
  <RouterView />

  <AlertContainer />
  <LoadingOverlay />
</template>