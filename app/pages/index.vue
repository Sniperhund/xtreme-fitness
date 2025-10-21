<script setup lang="ts">
const aboutUsNumbers = [
	{
		number: "600k+",
		text: "Arbejdstimer",
	},
	{
		number: "790+",
		text: "Programmer",
	},
	{
		number: "2560+",
		text: "Glade kunder",
	},
	{
		number: "2560+",
		text: "Sundere kroppe",
	},
]
</script>

<template>
	<!-- This file is too large if I don't split it up (100+ lines per component/section) -->
	<FrontPageHeader />
	<FrontPageExercises />
	<FrontPageAboutUs :about-us-numbers="aboutUsNumbers" />
	<FrontPageServices />
	<FrontPageStatements />
	<FrontPagePrices />
	<FrontPageTeam />
	<FrontPageContact />
	<FrontPageBlog />
</template>

<style lang="scss" scoped>
@use "styles/import" as *;
</style>
