<script setup lang="ts">
definePageMeta({
	middleware: ["auth"],
})

const toast = useToast()
const auth = useAuth()

const submit = (e: Event) => {
	let data: any

	try {
		data = Object.fromEntries(
			new FormData(event?.target as HTMLFormElement)
		)
	} catch {
		toast.show("Der opstod en fejl, prøv igen")
		return
	}

	auth.signin(data.email, data.password)
		.then(async () => await navigateTo("/my-page"))
		.catch((msg) => toast.show(msg))
}
</script>

<template>
	<NavHeader src="/headers/loginHeader.png" title="Login" />

	<section class="signin">
		<p class="caption">LOG IND FOR AT TILMELDE DIG EN TRÆNING</p>
		<h2>LOG IND</h2>

		<form @submit.prevent="submit">
			<input placeholder="Email" type="text" name="email" />
			<input placeholder="Password" type="password" name="password" />

			<FancyButton type="submit" class="submit-btn">Log ind</FancyButton>
		</form>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.signin {
	font-family: $font-teko;
	padding: 40px 0;
	@include maxWidth;
	text-align: center;

	.caption {
		color: $color-red;
		@include fontSize(15px);
		letter-spacing: 4.2px;
		max-width: 230px;
		margin: 0 auto;
	}

	& h2 {
		@include fontSize(30px);
		font-weight: 600;
		margin-bottom: 50px;
	}

	& form {
		text-align: initial;

		display: flex;
		flex-direction: column;
		gap: 20px;

		& input {
			width: 100%;
			padding: 18px 20px;
			border-radius: 100px;

			font-family: $font-ubuntu;
			@include fontSize(23px);
			color: black;
			border: 1px solid #777777;
		}

		& input::placeholder {
			color: #777777;
		}

		:deep(.submit-btn) {
			padding: 12px 30px 12px 20px;
			align-self: center;
			gap: 35px;
			border: 1px solid #777;
			width: 100%;
			display: flex;
			justify-content: space-between;

			& p {
				@include fontSize(23px);
				color: #777777;
			}

			.icon {
				padding: 12px 24px;

				& span {
					font-size: 15px !important;
				}
			}
		}
	}
}
</style>
