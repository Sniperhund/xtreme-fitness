<script setup lang="ts">
const props = defineProps<{
	aboutUsNumbers: { number: string; text: string }[]
}>()
</script>

<template>
	<div class="about-us-container">
		<section class="about-us">
			<nuxt-img src="/images/about_us2.png" />

			<p class="caption">Om Os</p>
			<h2>Velkommen til xtreme fitness</h2>

			<p class="text">
				Xtreme Fitness er stedet, hvor sved, grin og god musik går hånd
				i hånd. Vi lover ikke mirakler - men vi lover, at du bliver
				stærkere, gladere og får ondt i muskler, du ikke vidste, du
				havde!
			</p>

			<article class="numbers">
				<div
					v-for="{ number, text } in props.aboutUsNumbers"
					class="number-container"
				>
					<p class="number">{{ number }}</p>
					<p class="text">{{ text }}</p>
				</div>
			</article>

			<FancyButton
				to="/about-us"
				class="fancy-button"
				icon-class="fancy-button-icon"
				>Læs mere</FancyButton
			>
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.about-us-container {
	background: url("/images/about_us_background.jpg") right / cover no-repeat;
}

.about-us {
	padding: 40px 0 80px;
	@include maxWidth($max-width, 30px);

	text-align: center;
	color: white;

	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12px;

	& img {
		width: 100%;
		max-width: 420px;
		margin: 0 auto;
		margin-bottom: 65px - 12px; /* totalGapRequired (65px) - flexGap (12px) */
	}

	.caption,
	& h2 {
		text-transform: uppercase;
		font-family: $font-teko;
	}

	.caption {
		@include fontSize(15px);
		letter-spacing: 2.5px;
		color: $color-red;
	}

	& h2 {
		@include fontSize(30px);
		line-height: 1.16;
		font-weight: 600;
	}

	.text {
		@include fontSize(15px);
		font-family: $font-ubuntu;
		line-height: 1.66;
		max-width: 420px;
		margin: 0 auto;
	}

	.numbers {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		row-gap: 30px;
		column-gap: 28px;
	}

	.number-container {
		text-align: left;

		.number {
			@include fontSize(30px);
			font-weight: 700;
			line-height: 0.8;
			color: $color-red;
		}

		.text {
			@include fontSize(20px);
			font-weight: 600;
			line-height: 1.25;
		}
	}

	.fancy-button {
		padding: 9px 12px;
	}

	/* :deep makes vue ignore this as a 'scoped' class (https://vuejs.org/api/sfc-css-features) */
	:deep(.fancy-button-icon) {
		padding: 6px 16px;
	}
}
</style>
