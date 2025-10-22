<script setup lang="ts">
const { data, status } = useApiFetch("/employees")
</script>

<template>
	<div class="team-container" v-if="status == 'success'">
		<section class="team">
			<p class="caption">Trænere</p>
			<h2>Vores hold af eksperter</h2>

			<div class="employees-container">
				<article v-for="e in data.data" :key="e._id" class="employee">
					<nuxt-img :src="e.image" />
					<div>
						<h3>{{ e.name }}</h3>
						<p>{{ e.area }}</p>
					</div>

					<div class="social-media">
						<NuxtLink to="https://facebook.com">
							<Icon name="entypo-social:facebook-with-circle" />
						</NuxtLink>
						<NuxtLink to="https://x.com">
							<Icon name="entypo-social:twitter-with-circle" />
						</NuxtLink>
						<NuxtLink to="https://instagram.com">
							<Icon name="entypo-social:instagram-with-circle" />
						</NuxtLink>
					</div>
				</article>
			</div>
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.team {
	padding: 50px 0;
	@include maxWidth;
	text-align: center;
	color: white;

	.caption,
	& h2,
	& h3 {
		font-family: $font-teko;
	}

	.caption {
		@include fontSize(15px);
		letter-spacing: 2.5px;
	}

	& h2 {
		@include fontSize(30px);
		font-weight: 600;
	}
}

.employee {
	display: flex;
	flex-direction: column;
	gap: 35px;

	padding: 25px;

	max-width: 420px;
	margin: 0 auto;

	& img {
		border-radius: 50%;
		width: 100%;
	}

	& h3 {
		@include fontSize(38px);
		font-weight: 600;
	}

	& p {
		font-family: $font-ubuntu;
		@include fontSize(25px);
	}

	.social-media {
		display: flex;
		justify-content: center;
		gap: 20px;
		@include fontSize(70px);
	}
}

.team-container {
	background: url("/headers/section_background.png") center / cover no-repeat;
}
</style>
