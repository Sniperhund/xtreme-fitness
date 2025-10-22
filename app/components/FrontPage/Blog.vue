<script setup lang="ts">
const { data, status } = useApiFetch("/blogs", {
	transform: (e: any) => {
		const latestBlog: any = e.data[0]
		const date = new Date(latestBlog.createdAt)

		const day = date.getDay()
		const month = date.toLocaleString("default", { month: "short" })

		return { data: latestBlog, date: { day, month } }
	},
})
</script>

<template>
	<section class="blog">
		<p class="caption">Vores Nyheder</p>
		<h2>Seneste blogindlæg</h2>

		<article class="blog-post" v-if="status == 'success'">
			<div class="image-container">
				<nuxt-img :src="data?.data.image" />

				<div class="date-container">
					<p class="day">{{ data?.date.day }}</p>
					<p class="month">{{ data?.date.month }}</p>
				</div>
			</div>

			<h3>{{ data?.data.title }}</h3>

			<p class="text">{{ data?.data.teaser }}</p>

			<NuxtLink :to="`/blog/${data?.data._id}`">Læs mere</NuxtLink>
		</article>
		<article v-else>
			<p class="error">Der opstod en fejl - prøv venligst igen.</p>
		</article>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.blog {
	padding: 45px 0;
	@include maxWidth;

	text-align: center;

	.caption {
		font-family: $font-teko;
		@include fontSize(15px);
		letter-spacing: 4.2px;
		color: $color-red;
		text-transform: uppercase;
	}

	& h2 {
		font-family: $font-teko;
		@include fontSize(30px);
		font-weight: 600;
		text-transform: uppercase;
		margin-bottom: 30px;
	}
}

.blog-post {
	.image-container {
		position: relative;

		& img {
			width: 100%;
			margin-bottom: 60px;
		}

		.date-container {
			background: url("/headers/section_background.png") center / cover
				no-repeat;
			color: white;

			position: absolute;
			bottom: 0;
			left: 50%;
			transform: translateX(-50%) translateY(50%);
			z-index: 1;

			width: 115px;
			aspect-ratio: 1 / 1;
			border-radius: 50%;

			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;

			.day {
				font-family: $font-teko;
				@include fontSize(40px);
				font-weight: 600;
				line-height: 1;
				margin-bottom: -5px;
			}

			.month {
				font-family: $font-ubuntu;
				@include fontSize(15px);
				font-weight: 300;
			}
		}
	}

	& h3,
	.text {
		margin-bottom: 15px;
	}

	& h3 {
		font-family: $font-teko;
		@include fontSize(25px);
		font-weight: 500;
	}

	.text {
		padding: 0 30px;
		font-family: $font-ubuntu;
		@include fontSize(12px);
		font-weight: 300;
		line-height: 1.66;
		color: #777777;
	}

	& a {
		color: $color-red;
		font-family: $font-ubuntu;
		@include fontSize(15px);
	}
}
</style>
