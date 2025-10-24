<script setup lang="ts">
const { pricePage } = defineProps<{ pricePage?: boolean }>()
const auth = useAuth()
const toast = useToast()

const { data, status, error } = await useApiFetch("/subscriptions")

const addSubscription = (id: string) => {
	cfetch("/user", {
		method: "PUT",
		data: {
			id: auth.user.value?._id,
			subscription: id,
		},
	})
		.then(() => {
			toast.show("Du er nu tilføjet til dette abonnement")
		})
		.catch(async () => {
			await navigateTo("/signin")
		})
}
</script>

<template>
	<section class="prices">
		<p class="caption">Priser</p>
		<h2>Vores abonnementer</h2>

		<div class="subscriptions-container">
			<article class="subscription" v-for="s in data.data">
				<div class="image-container">
					<nuxt-img :src="s.image" />

					<div class="price-container">
						<p class="price">{{ s.price }} DKK</p>
						<p class="length">Mdr</p>
					</div>
				</div>

				<h3>{{ s.title }}</h3>

				<ul>
					<li v-for="f in s.list">
						<Icon name="material-symbols:check-rounded" size="20" />
						<p>{{ f }}</p>
					</li>
				</ul>

				<FancyButton
					flip
					:to="!pricePage ? '/prices' : undefined"
					:type="pricePage ? 'button' : undefined"
					@click="addSubscription(s._id)"
					>Tilmeld dig nu</FancyButton
				>
			</article>
		</div>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.prices {
	padding: 50px 0;
	@include maxWidth;
	text-align: center;

	.caption,
	& h2,
	& h3 {
		text-transform: uppercase;
		font-family: $font-teko;
	}

	.caption {
		color: $color-red;
		@include fontSize(15px);
		letter-spacing: 4.2px;
	}

	& h2 {
		@include fontSize(30px);
		font-weight: 600;
	}
}

.subscription {
	.image-container {
		position: relative;

		& img {
			width: 100%;
			margin-bottom: 90px;
		}

		.price-container {
			background: url("/headers/section_background.png") center / cover
				no-repeat;
			color: white;

			position: absolute;
			bottom: 0;
			left: 50%;
			transform: translateX(-50%) translateY(50%);
			z-index: 1;

			width: 128px;
			aspect-ratio: 1 / 1;
			border-radius: 50%;

			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;

			.price {
				font-family: $font-teko;
				@include fontSize(30px);
				font-weight: 600;
			}

			.length {
				font-family: $font-ubuntu;
				@include fontSize(22px);
				font-weight: 300;
			}
		}
	}

	& h3 {
		font-family: $font-teko;
		@include fontSize(38px);
		font-weight: 500;
		line-height: 1.44;
	}

	& ul {
		display: flex;
		flex-direction: column;
		gap: 20px;
		padding: 0 30px;

		margin-bottom: 20px;

		& li {
			display: grid;
			grid-template-columns: 20px 1fr;
			gap: 10px;
			align-items: center;

			& p {
				font-family: $font-ubuntu;
				@include fontSize(12px);
				font-weight: 300;
				text-align: left;
			}

			& span {
				color: $color-red;
			}
		}
	}
}

.subscriptions-container {
	display: flex;
	flex-direction: column;
	gap: 30px;
}
</style>
