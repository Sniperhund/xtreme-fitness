<script setup lang="ts">
import type { NuxtError } from "#app"

const props = defineProps({
	error: Object as () => NuxtError,
})
</script>

<template>
	<div>
		<p>Der opstod en fejl.</p>
		<h1>{{ error?.message }}</h1>
		<FancyButton to="/" :flip="true">Gå tilbage til forsiden</FancyButton>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

div {
	width: 100vw;
	height: 100vh;

	display: flex;
	flex-direction: column;
	gap: 20px;
	justify-content: center;
	align-items: center;

	& h1 {
		@include fontSize(24px);
		font-weight: 600;
	}

	& p {
		@include fontSize(18px);
	}
}
</style>
