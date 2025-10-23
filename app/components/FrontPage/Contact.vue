<script setup lang="ts">
const toast = useToast()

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

	cfetch("/message", {
		method: "POST",
		data,
	})
		.then((res) => toast.show(res.data.message))
		.catch((res) => toast.show(res.response.data.message))
}
</script>

<template>
	<div class="contact-container">
		<section class="contact">
			<nuxt-img src="/images/contact_us.png" />

			<div>
				<p class="caption">Kontakt os</p>
				<h2>Send os en besked og vi svarer hurtigst muligt</h2>
			</div>

			<form @submit.prevent="submit">
				<input placeholder="Navn" type="text" name="name" />
				<input placeholder="Telefon" type="tel" name="phone" />
				<input placeholder="Email" type="email" name="email" />
				<input placeholder="Emne" type="text" name="subject" />
				<textarea
					placeholder="Besked"
					name="message"
					rows="3"
				></textarea>

				<FancyButton type="submit" class="submit-btn">Send</FancyButton>
			</form>
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

.contact {
	padding: 45px 0;
	@include maxWidth;

	display: flex;
	flex-direction: column;
	gap: 35px;

	color: white;

	& img {
		width: 100%;
		max-width: 420px;
		margin: 0 auto;
	}

	.caption {
		color: $color-red;
		font-family: $font-teko;
		@include fontSize(15px);
		letter-spacing: 4.2px;
		text-align: center;
		text-transform: uppercase;
	}

	& h2 {
		text-align: center;
		font-family: $font-teko;
		@include fontSize(30px);
		font-weight: 600;
		line-height: 1.15;
		text-transform: uppercase;
	}

	& form {
		display: flex;
		flex-direction: column;
		gap: 18px;

		& input,
		& textarea {
			width: 100%;
			padding: 18px 25px;
			border-radius: 100px;

			font-family: $font-ubuntu;
			@include fontSize(23px);
			color: black;
		}

		& textarea {
			padding: 28px 25px;
			border-radius: 50px;
		}

		& input::placeholder,
		& textarea::placeholder {
			color: #777777;
		}
	}

	:deep(.submit-btn) {
		padding: 12px 12px 12px 36px;
		align-self: center;
		gap: 35px;

		& p {
			@include fontSize(20px);
		}

		.icon {
			padding: 10px 14px;

			& span {
				font-size: 15px !important;
			}
		}
	}
}

.contact-container {
	background: url("/images/contact_us_background.jpg") right / cover no-repeat;
}
</style>
