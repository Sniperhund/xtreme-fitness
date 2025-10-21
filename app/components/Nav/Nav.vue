<script setup lang="ts">
const showMenu = useState("show-menu", () => false)

const route = useRoute()

const close = () => {
	showMenu.value = false
}

watch(
	() => route.fullPath,
	() => close()
)
</script>

<template>
	<nav>
		<NuxtLink to="/">
			<nuxt-img src="/icons/logo.png" />
		</NuxtLink>
		<Icon
			name="material-symbols:menu-rounded"
			size="30"
			@click="showMenu = true"
		/>
	</nav>
	<ul class="menu" :class="{ active: showMenu }">
		<Icon
			name="material-symbols:close-rounded"
			size="30"
			class="close"
			@click="close"
		/>
		<li><NuxtLink to="/services" @click="close">Tjenester</NuxtLink></li>
		<li><NuxtLink to="/trainers" @click="close">Trænere</NuxtLink></li>
		<li><NuxtLink to="/prices" @click="close">Priser</NuxtLink></li>
		<li><NuxtLink to="/about-us" @click="close">Om os</NuxtLink></li>
		<li><NuxtLink to="/signin" @click="close">Log ind</NuxtLink></li>
	</ul>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

nav,
.menu {
	position: absolute;
	top: 0;
	left: 0;
	z-index: 5;
}

nav {
	width: 100%;

	display: flex;
	justify-content: space-between;
	align-items: center;

	padding: 15px;
	color: white;
}

.menu {
	width: 100vw;
	height: 100vh;
	z-index: 10;

	transform: translateY(-100%);
	transition: transform 0.2s ease-out;

	background-color: $color-background-black;
	color: white;

	display: flex;
	flex-direction: column;
	align-items: flex-end;
	gap: 25px;

	padding: 27px 32px;

	.close {
		margin-bottom: 45px - 25px; /* totalGapRequired (45px) - flexGap (25px) */
	}

	& a {
		font-family: $font-ubuntu;
		@include fontSize(23px);
		font-weight: 500;
	}
}

.menu.active {
	transform: none;
}
</style>
