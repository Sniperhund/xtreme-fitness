<script setup lang="ts">
const { toasts, remove } = useToast()

const { admin } = defineProps<{ admin?: boolean }>()
</script>

<template>
	<div class="toast-container">
		<TransitionGroup name="toast">
			<div
				v-for="toast in toasts"
				:key="toast.id"
				class="toast"
				:class="[toast.type, { toastAdmin: admin }]"
				@click="remove(toast.id)"
			>
				{{ toast.message }}
			</div>
		</TransitionGroup>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/dark_theme" as *;
@use "styles/import" as *;

.toast-container {
	position: fixed;
	bottom: 0;
	right: 0;
	z-index: 100;

	padding: 20px;

	display: flex;
	flex-direction: column;
	gap: 10px;

	font-family: $font-ubuntu;
}

.toast {
	background-color: white;
	box-shadow: 2px 2px 20px 5px rgba(0, 0, 0, 0.25);
	border: 1px solid $color-red;
	border-radius: 8px;

	padding: 10px 16px;
	min-width: 200px;

	cursor: pointer;

	transition: transform 0.2s ease, opacity 0.2s ease;
}

@media screen and (max-width: 425px) {
	.toast,
	.toast-container {
		width: 100%;
	}
}

.toastAdmin {
}

.toast-enter-from {
	opacity: 0;
	transform: translateX(50px);
}
.toast-enter-active {
	transition: all 0.3s ease-out;
}
.toast-enter-to {
	opacity: 1;
	transform: translateX(0);
}

.toast-leave-from {
	opacity: 1;
	transform: translateX(0);
}
.toast-leave-active {
	transition: all 0.3s ease-in;
}
.toast-leave-to {
	opacity: 0;
	transform: translateX(50px);
}
</style>
