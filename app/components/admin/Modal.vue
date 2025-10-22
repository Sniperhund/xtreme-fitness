<script setup lang="ts">
const props = defineProps<{ class?: string; shown: boolean }>()
const emit = defineEmits<{
	(e: "backdrop-click"): void
}>()
</script>

<template>
	<Transition>
		<div
			class="modal-container"
			v-show="shown"
			@click="emit('backdrop-click')"
		>
			<div class="modal" :class="props.class" @click.stop>
				<slot />
			</div>
		</div>
	</Transition>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;
@use "styles/dark_theme" as *;

.modal {
	padding: 20px;
	background-color: $clr-surface-a20;
	border-radius: 10px;
}

.modal-container {
	position: absolute;
	top: 0;
	left: 0;
	z-index: 20;

	width: 100vw;
	height: 100vh;

	backdrop-filter: blur(10px);
	display: flex;
	justify-content: center;
	align-items: center;
}

.v-enter-active,
.v-leave-active {
	transition: opacity 0.2s ease;
}

.v-enter-from,
.v-leave-to {
	opacity: 0;
}
</style>
