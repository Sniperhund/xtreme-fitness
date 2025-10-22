<script setup lang="ts">
const { data, status, error } = await useApiFetch("/exercises")

const swiperContainerRef = ref(null)
const swiper = useSwiper(swiperContainerRef, { loop: true })
</script>

<template>
	<section class="exercises" v-if="status == 'success'">
		<p class="caption">Dette tilbyder vi</p>
		<h2>Vi tilbyder eksklusive øvelser</h2>

		<ClientOnly>
			<swiper-container ref="swiperContainerRef">
				<swiper-slide v-for="slide in data.data" :key="slide._id">
					<article class="exercise">
						<nuxt-img :src="slide.image" />
						<h3>{{ slide.title }}</h3>
						<p>{{ slide.teaser }}</p>
					</article>
				</swiper-slide>
			</swiper-container>
		</ClientOnly>

		<div class="page-btns">
			<div @click="swiper.prev()">
				<Icon name="material-symbols:chevron-left-rounded" size="22" />
			</div>
			<div @click="swiper.next()">
				<Icon name="material-symbols:chevron-right-rounded" size="22" />
			</div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.exercises {
	padding: 50px 0;
	text-align: center;
	font-family: $font-teko;

	@include maxWidth;

	.caption,
	& h2,
	& h3 {
		text-transform: uppercase;
	}

	.caption {
		color: $color-red;
		@include fontSize(15px);
		letter-spacing: 4.2px;
	}

	& h2 {
		@include fontSize(30px);
		line-height: 1.16;
		font-weight: 600;

		margin-bottom: 30px;
	}

	swiper-container {
		margin-bottom: 30px;
	}

	.page-btns {
		display: flex;
		justify-content: center;
		gap: 10px;

		& div {
			cursor: pointer;
			display: flex;
			justify-content: center;
			align-items: center;
			color: white;
			background-color: black;
			padding: 10px;
			border-radius: 50%;
		}
	}

	.exercise {
		display: flex;
		flex-direction: column;
		gap: 4px;

		width: 100%;
		padding: 0 50px;

		& img {
			aspect-ratio: 1;
			object-fit: contain;
			min-height: 90px;
			margin: 0 auto;
		}

		& h3 {
			font-family: $font-teko;
			@include fontSize(25px);
			font-weight: 500;
		}

		& p {
			@include fontSize(12px);
			font-family: $font-ubuntu;
			font-weight: 300;
			line-height: 1.66;
			color: #777;
			max-width: 400px;
			margin: 0 auto;
		}
	}
}
</style>
