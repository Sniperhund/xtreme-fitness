<script setup lang="ts">
const props = defineProps<{ src?: string; title: string }>()
</script>

<template>
	<header>
		<nuxt-img :src="props.src" v-if="props.src" class="background" />
		<div v-else class="background" />

		<h1>{{ props.title }}</h1>
	</header>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

header {
	position: relative;
	padding: 70px 0;
	color: white;

	.background {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}

	& > div {
		background-color: rgba(0, 0, 0, 0.9);
	}

	& img {
		opacity: 0.9;
		filter: brightness(0.6);
		object-fit: cover;
	}

	& h1 {
		@include maxWidth;
		text-align: center;
		font-family: $font-teko;
		@include fontSize(40px);
		font-weight: 700;
		line-height: 1;
		letter-spacing: 1.6px;
		text-transform: uppercase;
	}
}
</style>
