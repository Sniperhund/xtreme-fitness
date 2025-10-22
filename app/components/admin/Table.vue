<script setup lang="ts">
// TODO: Add optimization for larger datasets (like pagination)

export type Row = {
	name: string
	class?: string
	width?: string
	type?: "image"
	displayName?: string
}

type TableProps = {
	rows: Row[]
	data: any
}

const { rows, data } = defineProps<TableProps>()
</script>

<template>
	<table>
		<thead>
			<tr>
				<th
					v-for="row in rows"
					:key="row.name"
					:class="row.class"
					:style="{ width: row.width }"
				>
					{{ row.displayName || row.name }}
				</th>
			</tr>
		</thead>
		<tbody>
			<tr v-for="(item, i) in data" :key="i">
				<td v-for="(row, j) in rows" :key="j">
					<slot :name="row.name" :item="item" :index="i">
						<p v-if="row.type != 'image'">{{ item[row.name] }}</p>
						<nuxt-img v-else :src="item[row.name]" />
					</slot>
				</td>
			</tr>
		</tbody>
	</table>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;
@use "styles/dark_theme" as *;

table {
	width: 100%;
	text-align: left;
	border-collapse: collapse;
	@include fontSize(12px);

	& th,
	& td {
		border: 1px solid $clr-surface-a30;
		padding: 8px;
	}

	& th {
		text-transform: capitalize;
	}

	& img {
		max-height: 50px;
		border-radius: 5px;
	}

	/* Remove outer borders */
	& tr:first-child th {
		border-top: none;
	}

	& tr:last-child td {
		border-bottom: none;
	}

	& th:first-child,
	& td:first-child {
		border-left: none;
	}

	& th:last-child,
	& td:last-child {
		border-right: none;
	}
}
</style>
