<script setup lang="ts">
const props = defineProps<{
	class?: string
	iconClass?: string
	to: string
	flip?: boolean
}>()
</script>

<template>
	<NuxtLink :to="props.to" :class="[props.class, { flipped: props.flip }]">
		<p><slot /></p>
		<div class="icon" :class="props.iconClass">
			<Icon name="material-symbols:play-arrow-rounded" size="9" />
		</div>
	</NuxtLink>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

a {
	display: inline-flex;
	gap: 8px;
	align-items: center;

	padding: 6px 4px 6px 8px;
	border-radius: 100px;
	border: 1px solid $color-border;

	& p {
		@include fontSize(12px);
		font-family: $font-ubuntu;
		font-weight: 500;
	}

	.icon {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 5px 10px;
		background: url("/headers/section_background.png") center / cover
			no-repeat;
		border-radius: 100px;
		color: white;
	}

	/* Icon */
	& span {
	}
}

.flipped {
	background: url("/headers/section_background.png") center / cover no-repeat;
	color: white;
	border: none;

	.icon {
		background: white;
		color: $color-red;
	}
}
</style>
