<!-- pages/index.vue -->
<script setup lang="ts">
import { navigateTo } from '#app'

// Esto funciona tanto en SSR como en cliente
navigateTo('/dashboard')
</script>
