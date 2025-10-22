<script setup lang="ts">
const props = defineProps<{ shown: boolean; data: any }>()

const emit = defineEmits<{
	(e: "update:shown", value: boolean): void
	(e: "submit"): void
}>()

const submit = () => {
	emit("submit")
	emit("update:shown", false)
}
</script>

<template>
	<AdminModal
		v-model:shown="props.shown"
		@backdrop-click="emit('update:shown', false)"
	>
		<AdminButton @click="submit">Submit</AdminButton>
	</AdminModal>
</template>
