<script setup lang="ts">
const route = useRoute()

const { data, status } = useApiFetch(`/blog/${route.params.id}`, {
	transform: (e) => e.data,
})
</script>

<template>
	<NavHeader :title="data.title" v-if="status == 'success'" />

	<section class="blog" v-if="status == 'success'">
		<nuxt-img :src="data.image" />

		<p>{{ data.content }}</p>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.blog {
	padding: 25px 0;
	@include maxWidth;

	display: flex;
	flex-direction: column;
	gap: 20px;

	& img {
		width: 100%;
	}

	& p {
		color: #777777;
		font-family: $font-ubuntu;
		@include fontSize(15px);
		font-weight: 300;
		line-height: 2.25;
		white-space: pre-wrap; /* Please add some new lines for the next exam (for the next group... I hopefully don't have to do this again ) */
	}
}
</style>
