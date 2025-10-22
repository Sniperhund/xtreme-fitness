<script setup lang="ts">
const { data, status, error } = await useApiFetch("/reviews")

const swiperContainerRef = ref(null)
const swiper = useSwiper(swiperContainerRef, { loop: true })
</script>

<template>
	<div class="statements-container" v-if="status == 'success'">
		<section class="statements">
			<p class="caption">Udtalelser</p>
			<h2>Det siger vores kunder om os</h2>

			<ClientOnly>
				<swiper-container ref="swiperContainerRef">
					<swiper-slide
						v-for="statement in data.data"
						:key="statement._id"
					>
						<article class="statement">
							<p class="message">
								<Icon
									name="material-symbols:format-quote-rounded"
									size="30"
									class="icon"
								/>
								{{ statement.content }}
							</p>
							<p class="author">{{ statement.author }}</p>
							<p class="position">{{ statement.position }}</p>
						</article>
					</swiper-slide>
				</swiper-container>
			</ClientOnly>

			<div class="page-btns">
				<div @click="swiper.prev()">
					<Icon
						name="material-symbols:chevron-left-rounded"
						size="22"
					/>
				</div>
				<div @click="swiper.next()">
					<Icon
						name="material-symbols:chevron-right-rounded"
						size="22"
					/>
				</div>
			</div>

			<nuxt-img src="/images/reviews.png" />
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.statements {
	text-align: center;
	padding: 60px 0 40px;
	@include maxWidth;
	color: white;

	.caption {
		color: $color-red;
		font-family: $font-teko;
		@include fontSize(15px);
		letter-spacing: 2.5px;
	}

	& h2 {
		font-family: $font-teko;
		@include fontSize(30px);
		font-weight: 600;
		line-height: 1.16;
	}
}

.statement {
	padding: 17px 50px;
	max-width: 400px + (50px * 2);
	margin: 0 auto;

	.message {
		position: relative;

		font-family: $font-ubuntu;
		@include fontSize(15px);
		line-height: 1.33;
		margin-bottom: 15px;
	}

	.author {
		font-family: $font-teko;
		@include fontSize(26px);
		font-weight: 500;
		line-height: 0.8;
		margin-bottom: 8px;
	}

	.position {
		font-family: $font-ubuntu;
		@include fontSize(13px);
		font-weight: 300;
	}

	.icon {
		position: absolute;
		top: -20px;
		left: -20px;
		transform: rotateX(180deg) rotateY(180deg);
		color: $color-red;
	}
}

.page-btns {
	display: flex;
	justify-content: center;
	gap: 10px;

	margin-bottom: 55px;

	& div {
		display: flex;
		justify-content: center;
		align-items: center;

		padding: 10px;
		border-radius: 50%;
		border: 1px solid white;
	}
}

.statements img {
	padding: 0 50px;
	margin: 0 auto;
}

.statements-container {
	background-image: url("/images/reviews_background.jpg");
}
</style>
