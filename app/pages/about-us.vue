<script setup lang="ts">
const infoContainerRef = ref<HTMLDivElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)

const numbers: { number: string; text: string }[] = [
	{
		number: "600K+",
		text: "Working hours",
	},
	{
		number: "790+",
		text: "Success program",
	},
	{
		number: "2560+",
		text: "Happy clients",
	},
	{
		number: "830+",
		text: "Perfect bodies",
	},
]

const isVideoPaused = ref<boolean>(true)

const toggleVideo = () => {
	console.log("Toggle video", videoRef.value?.paused)
	if (videoRef.value?.paused) videoRef.value?.play()
	else videoRef.value?.pause()
	isVideoPaused.value = !isVideoPaused.value
}
</script>

<template>
	<NavHeader src="/headers/aboutHeader.png" title="Om os" />

	<section class="about-us-intro">
		<nuxt-img src="/images/about_us2.png" />

		<p class="caption">Om os</p>
		<h2>Velkommen til xtreme fitness</h2>

		<p class="text">
			Xtreme Fitness er stedet, hvor sved, grin og god musik går hånd i
			hånd. Vi lover ikke mirakler - men vi lover, at du bliver stærkere,
			gladere og får ondt i muskler, du ikke vidste, du havde!
		</p>
	</section>

	<section class="video">
		<nuxt-img
			src="/headers/section_background.png"
			class="gradient"
			:style="{
				height: `${
					(infoContainerRef?.offsetHeight || 0) +
					80 /* 80 is the overlap for the video */
				}px`,
			}"
		/>

		<article class="numbers" ref="infoContainerRef">
			<div v-for="{ number, text } in numbers" class="number-container">
				<p class="number">{{ number }}</p>
				<p class="text">{{ text }}</p>
			</div>
		</article>

		<div class="video-container" @click="toggleVideo">
			<video
				src="/video/aboutVideo.mp4"
				ref="videoRef"
				poster="/video/video_img.jpg"
			/>

			<nuxt-img src="/icons/video_img_icon.png" v-if="isVideoPaused" />
		</div>
	</section>

	<FrontPageContact />
	<FrontPageBlog />
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.about-us-intro {
	padding: 40px 0;
	@include maxWidth;
	text-align: center;

	& img {
		width: 100%;
		max-width: 420px;
		margin: 0 auto;
		margin-bottom: 25px;
	}

	.caption {
		color: $color-red;
		font-family: $font-teko;
		@include fontSize(15px);
		letter-spacing: 2.25px;
		text-transform: uppercase;
	}

	& h2 {
		font-family: $font-teko;
		@include fontSize(30px);
		font-weight: 600;
		text-transform: uppercase;
		margin-bottom: 20px;
	}

	.text {
		color: #777777;
		font-family: $font-ubuntu;
		@include fontSize(15px);
		font-weight: 300;
		line-height: 1.66;
	}
}

.gradient {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	z-index: -1;
}

.video {
	position: relative;
	padding-bottom: 60px;

	display: flex;
	flex-direction: column;
	gap: 30px;

	.numbers {
		padding-top: 60px;
		@include maxWidth($localSidePadding: 40px);
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		row-gap: 30px;
		color: white;
		width: 100%;

		.number-container:nth-child(even) {
			text-align: right;
		}

		.number {
			font-family: $font-ubuntu;
			font-weight: 600;
			@include fontSize(30px);
			line-height: 1;
		}

		.text {
			font-family: $font-teko;
			font-weight: 500;
			@include fontSize(20px);
		}
	}

	.video-container {
		@include maxWidth($localSidePadding: 40px);
		position: relative;

		& img {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
		}
	}
}
</style>
