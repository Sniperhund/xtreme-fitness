<script setup lang="ts">
definePageMeta({
	layout: false,
})

useSeoMeta({
	title: "Xtreme Fitness - Admin",
})

const auth = useAuth()

const signout = async () => {
	auth.signout()
	await navigateTo("/signin")
}
</script>

<template>
	<ToastContainer />
	<div class="container">
		<aside>
			<h1>Admin</h1>

			<AdminButton type="link" to="/admin/blog">Blog</AdminButton>

			<AdminButton type="button" @click="signout" class="mt-auto"
				>Sign out</AdminButton
			>
			<AdminButton type="button" @click="navigateTo('/')"
				>Return to frontpage</AdminButton
			>
		</aside>
		<div class="content">
			<NuxtPage />
		</div>
	</div>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;
@use "styles/dark_theme" as *;

aside {
	padding: 20px;

	height: 100vh;
	width: 15%;
	min-width: 250px;
	max-width: 300px;

	display: flex;
	flex-direction: column;
	gap: 15px;

	background-color: $clr-surface-a10;

	& h1 {
		@include fontSize(20px);
		margin-bottom: 30px - 15px;
	}
}

.container {
	display: flex;
	overflow: hidden;

	width: 100%;
	max-width: initial;

	background-color: $clr-surface-a0;
	color: white;
}

.content {
	overflow-y: auto;
	width: 100%;
	padding: 15px;
}
</style>
