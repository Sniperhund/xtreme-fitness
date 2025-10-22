<script setup lang="ts">
const props = defineProps<{
	type?: "button" | "link" | "submit"
	to?: string
}>()
</script>

<template>
	<NuxtLink
		to="/admin/blog"
		v-if="props.type == 'link'"
		class="button"
		active-class="active"
	>
		<slot />
	</NuxtLink>
	<button
		v-else
		class="button"
		:type="props.type == 'submit' ? 'submit' : 'button'"
	>
		<slot />
	</button>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;
@use "styles/dark_theme" as *;

.button {
	width: 100%;
	padding: 6px;
	border-radius: 10px;
	cursor: pointer;
	transition: scale 0.15s ease-in-out, background-color 0.15s ease-in-out;
	text-align: left;

	&:hover {
		scale: 1.025;
		background-color: color-mix(in srgb, currentColor 20%, transparent);
	}

	&.active {
		color: $clr-primary-a30;
	}
}
</style>
