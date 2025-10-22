<script setup lang="ts">
const props = defineProps<{
	label?: string
	value?: string | number
	type?: string
	placeholder?: string
	error?: string
	accept?: string
	required?: boolean
	name: string
}>()
</script>

<template>
	<div class="input">
		<label v-if="props.label">{{ props.label }}</label>

		<input
			:name="props.name"
			:type="props.type || 'text'"
			:placeholder="props.placeholder"
			:value="props.value"
			:accept="props.accept"
			:required="props.required"
		/>

		<p v-if="props.error">{{ props.error }}</p>
	</div>
</template>

<style scoped>
.input {
	display: flex;
	flex-direction: column;
	margin-bottom: 16px;
}

.input label {
	font-weight: 500;
	margin-bottom: 4px;
}

.input input {
	padding: 4px;
	border: 1px solid #ccc;
	border-radius: 5px;
	color: black;
}

.input p {
	color: red;
	font-size: 0.875rem;
	margin-top: 4px;
}
</style>
