<script setup lang="ts">
const infoContainerRef = ref<HTMLDivElement | null>(null)

const { data, status } = useApiFetch("/services")
</script>

<template>
	<section class="services" v-if="status == 'success'">
		<nuxt-img
			src="/headers/section_background.png"
			class="gradient"
			:style="{
				height: `${
					(infoContainerRef?.offsetHeight || 0) +
					60 /* 60 is the overlap for the first service */
				}px`,
			}"
		/>
		<div class="info" ref="infoContainerRef">
			<p>Vores tjenester</p>
			<h2>LØSNINGER TIL AT BEVÆGE SIG BEDRE OG FØLE SIG SUNDERE</h2>
		</div>

		<div class="services-container">
			<article
				v-for="service in data.data"
				:key="service._id"
				:style="{ backgroundImage: `url(${service.image})` }"
				class="service"
			>
				<nuxt-img :src="service.icon" />
				<h3>{{ service.title }}</h3>
				<p>{{ service.teaser }}</p>
			</article>
		</div>

		<div class="btn-container">
			<FancyButton flip to="/prices" class="btn"
				>Tilmeld dig nu</FancyButton
			>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.gradient {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	z-index: -1;
}

.btn-container {
	display: flex;
	justify-content: center;
}

.btn {
	border: 1px solid $color-red;
	margin: 0 auto;
	scale: 1.2;
}

.info {
	text-align: center;
	font-family: $font-teko;
	padding: 60px 0 30px;
	color: white;

	& p {
		@include fontSize(15px);
		letter-spacing: 4.2px;
	}

	& h2 {
		@include fontSize(30px);
		font-weight: 600;
		line-height: 1.16;
	}
}

.info,
.services-container {
	@include maxWidth;
}

.services {
	position: relative;
	padding-bottom: 80px;

	.services-container {
		display: flex;
		flex-direction: column;
		gap: 30px;
		/* TODO: Make sidePadding a global variable */
		padding: 0 55px - $sidePadding; /* totalPaddingRequired (55px) - maxWidth's side padding (20px) */
		margin-bottom: 30px;
	}

	.service {
		padding: 10px 13px;
		padding-top: 192px;
		color: white;
		background-position: top;
		background-size: cover;

		& img {
			margin-bottom: 10px;
		}

		& h3 {
			@include fontSize(20px);
			font-family: $font-teko;
			line-height: 1;
			font-weight: 600;
		}

		& p {
			@include fontSize(11px);
			line-height: 1.8;
		}
	}
}
</style>
