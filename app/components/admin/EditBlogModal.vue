<script setup lang="ts">
const props = defineProps<{ shown: boolean; data: any }>()

const data = computed(() => props.data ?? {}) // Laziness prevails
const newEntry = computed(() => (props.data ? true : false))

const emit = defineEmits<{
	(e: "update:shown", value: boolean): void
	(e: "submit"): void
}>()

const submit = (e: Event) => {
	const formData = new FormData(e.target as HTMLFormElement)

	if (!newEntry) {
		formData.append("id", props.data._id)

		cfetch("/blog", {
			method: "PUT",
			data: formData,
		}).then((res) => {
			emit("submit")
			emit("update:shown", false)
		})
	} else {
		cfetch("/blog", {
			method: "POST",
			data: formData,
		})
	}
}
</script>

<template>
	<AdminModal
		v-model:shown="props.shown"
		@backdrop-click="emit('update:shown', false)"
	>
		<form @submit.prevent="submit">
			<AdminInput
				name="title"
				label="Title"
				:value="data.title"
				:required="newEntry"
			/>
			<AdminInput
				name="image"
				label="Image"
				type="file"
				accept="image/*"
				:required="newEntry"
			/>
			<AdminTextarea
				name="teaser"
				label="Teaser"
				:rows="3"
				:value="data.teaser"
				:required="newEntry"
			/>
			<AdminTextarea
				name="content"
				label="Content"
				:rows="3"
				:value="data.content"
				:required="newEntry"
			/>
			<AdminInput
				name="author"
				label="Author"
				:value="data.author"
				:required="newEntry"
			/>

			<AdminButton type="submit">Submit</AdminButton>
		</form>
	</AdminModal>
</template>

<style lang="scss" scoped>
:deep(.modal) {
	width: 40%;
}
</style>
