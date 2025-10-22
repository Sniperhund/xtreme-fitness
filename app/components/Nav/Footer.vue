<template>
	<div class="footer-container">
		<footer>
			<div class="info">
				<nuxt-img src="/icons/logo.png" />

				<p>Hos os handler træning om glæde, kvalitet og resultater</p>

				<div class="social-media">
					<NuxtLink to="https://facebook.com">
						<Icon name="ri:facebook-fill" />
					</NuxtLink>
					<NuxtLink to="https://x.com">
						<Icon name="ri:twitter-fill" />
					</NuxtLink>
					<NuxtLink to="https://instagram.com">
						<Icon name="ri:instagram-fill" />
					</NuxtLink>
				</div>
			</div>

			<div class="contact">
				<p class="heading">Kontakt os</p>

				<div>
					<p>Adresse:</p>
					<p>Nørregade 42, 9000 Aalborg</p>
				</div>

				<div>
					<p>Email:</p>
					<p>info@xtremefitness.dk</p>
				</div>

				<div>
					<p>Telefon:</p>
					<p>+45 99751642</p>
				</div>
			</div>

			<p class="copyright">
				Copyright 2025 xtremefitness.dk - All Rights Reserved
			</p>
		</footer>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

footer {
	padding-top: 40px;
	text-align: center;

	& > div {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.info {
		color: #ababab;
		@include maxWidth;
		margin: 0 auto 30px;
		gap: 12px;

		.social-media {
			display: flex;
			gap: 12px;
			justify-content: center;
			font-size: 20px;

			color: white;

			& > a {
				display: flex;
				justify-content: center;
				align-items: center;

				width: 40px;
				height: 40px;
				border-radius: 50%;
				background: rgba(119, 119, 119, 0.45);
			}
		}
	}

	.contact {
		color: white;
		gap: 12px;
		margin-bottom: 12px;

		.heading {
			font-family: $font-teko;
			@include fontSize(25px);
		}

		& > div {
			font-family: $font-ubuntu;
			@include fontSize(12px);

			:deep(p:nth-child(1)) {
				margin-bottom: 6px;
			}

			:deep(p:nth-child(2)) {
				color: #777777;
			}
		}
	}

	.copyright {
		color: #ababab;
		font-family: $font-ubuntu;
		@include fontSize(10px);
		font-weight: 300;

		padding: 14px 0;
		border-top: 1px solid rgba(171, 171, 171, 0.4);
	}
}

.footer-container {
	background-color: black;
}
</style>
