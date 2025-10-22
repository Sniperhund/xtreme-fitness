<script setup lang="ts">
import EditBlogModal from "~/components/admin/EditBlogModal.vue"
import type { Row } from "~/components/admin/Table.vue"

const rows: Row[] = [
	{
		name: "_id",
		displayName: "Id",
	},
	{
		name: "title",
	},
	{
		name: "image",
		type: "image",
	},
	{
		name: "author",
	},
	{
		name: "action",
	},
]

const { data, status, refresh } = useApiFetch("/blogs")

const modalShown = ref(false)
const modalData = ref<any | null>(null)

const edit = (item: any) => {
	modalData.value = item
	modalShown.value = true
}
</script>

<template>
	<AdminTable :rows="rows" :data="data.data">
		<template #action="{ item, index }">
			<div>
				<AdminButton type="button" @click="edit(item)">
					Edit
				</AdminButton>
				<AdminButton type="button">Delete</AdminButton>
			</div>
		</template>
	</AdminTable>

	<EditBlogModal
		v-model:shown="modalShown"
		:data="modalData"
		@submit="refresh()"
	/>
</template>
