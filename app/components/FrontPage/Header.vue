<template>
	<header>
		<Nav />

		<h1>Xtreme Fitness</h1>
		<h2>Bliv stærk</h2>

		<p class="text">
			Det bedste fitnesscenter — hvor styrke og sundhed vokser sammen.
		</p>

		<NuxtLink to="/prices">
			<p>Tilmeld dig nu</p>
			<div class="icon">
				<Icon name="material-symbols:play-arrow-rounded" size="9" />
			</div>
		</NuxtLink>
	</header>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

header {
	padding: 66px 0 22px;
	position: relative;

	color: white;
	text-align: center;

	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: 8px;

	& h1 {
		@include fontSize(25px);
		font-family: $font-teko;
		letter-spacing: 7.5px;
		text-transform: uppercase;
	}

	& h2 {
		@include fontSize(30px);
		font-family: $font-teko;
		font-weight: 700;
		letter-spacing: 1.2px;
		text-transform: uppercase;
		line-height: 1;
	}

	.text {
		@include fontSize(12px);
		font-family: $font-ubuntu;
		max-width: 210px;
		margin: 0 auto 10px;
	}

	& a {
		display: flex;
		gap: 8px;
		align-items: center;

		padding: 6px 4px 6px 8px;
		border-radius: 100px;
		border: 1px solid $color-border;

		& p {
			@include fontSize(12px);
			font-family: $font-ubuntu;
			font-weight: 500;
		}

		.icon {
			display: flex;
			justify-content: center;
			align-items: center;
			padding: 5px 10px;
			background: url("/headers/section_background.png") center / cover
				no-repeat;
			border-radius: 100px;
		}

		/* Icon */
		& span {
		}
	}

	&::before {
		content: "";
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: url("/headers/mainHeader.jpg") center / cover no-repeat
			lightgray;
		opacity: 0.9;
		filter: brightness(0.6);
		z-index: -1;
	}
}
</style>
