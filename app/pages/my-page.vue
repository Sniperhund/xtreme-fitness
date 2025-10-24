<script setup lang="ts">
const auth = useAuth()
const toast = useToast()

const subscription = ref<any>(undefined)
const subscriptionStatus = ref<any>("pending")
const registration = ref<any>(undefined)
const registrationStatus = ref<any>(undefined)

const fetchSubscription = () => {
	if (!subscription) return

	cfetch(`/subscription/${auth.user.value.subscription}`)
		.then((res) => {
			subscription.value = res.data.data
			subscriptionStatus.value = "success"
		})
		.catch(() => {
			subscriptionStatus.value = "error"
		})

	cfetch(`/user/${auth.user.value._id}/workouts`)
		.then((res) => {
			registration.value = res.data
			registrationStatus.value = "success"
		})
		.catch(() => {
			registrationStatus.value = "error"
		})
}

const { data, status } = useApiFetch("/workouts")

watch(
	auth.user,
	(user) => {
		if (auth.token.value == null) navigateTo("/signin")
		if (user == undefined) return

		if (user.role == "admin") {
			navigateTo("/admin")
		}

		fetchSubscription()
	},
	{
		deep: true,
		immediate: true,
	}
)

const removeWorkout = async (id: string) => {
	try {
		await cfetch(`/user/${auth.user.value._id}/enroll/${id}`, {
			method: "DELETE",
		})
	} catch {
		toast.show("Der opstod en fejl. Prøv igen")
	}

	fetchSubscription()
}

const addWorkout = async (id: string) => {
	try {
		await cfetch(`/user/${auth.user.value._id}/enroll`, {
			method: "POST",
			data: {
				workoutId: id,
			},
		})
	} catch {
		toast.show("Der opstod en fejl. Prøv igen")
	}

	fetchSubscription()
}
</script>

<template>
	<NavHeader src="/headers/myPageHeader.png" title="Min side" />

	<section class="my-subscription" v-if="subscriptionStatus == 'success'">
		<p class="caption">Abonnement</p>
		<h2>Mit abbonnement</h2>

		<nuxt-img :src="subscription?.image" />

		<p class="current-subscription">{{ subscription?.title }}</p>
	</section>

	<section class="my-registrations">
		<p class="caption">Oversigt</p>
		<h2>Mine tilmeldinger</h2>

		<table v-if="registrationStatus == 'success'">
			<thead>
				<tr>
					<th>Hold</th>
					<th>Dag</th>
					<th>Tidspunkt</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="workout in registration">
					<td>{{ workout.title }}</td>
					<td>{{ workout.weekday }}</td>
					<td>{{ workout.time }}</td>
					<td>
						<Icon
							@click="removeWorkout(workout._id)"
							name="material-symbols:delete-rounded"
						/>
					</td>
				</tr>
			</tbody>
		</table>
	</section>

	<section class="available-registrations my-registrations">
		<p class="caption">Kalender</p>
		<h2>Holdtilmelding</h2>

		<table v-if="subscriptionStatus == 'success' && status == 'success'">
			<thead>
				<tr>
					<th>Hold</th>
					<th>Dag</th>
					<th>Tidspunkt</th>
					<th>Tilmeld</th>
				</tr>
			</thead>
			<tbody>
				<tr
					v-for="workout in data.data.filter(
						(w: any) => !registration?.some((r: any) => r._id == w._id)
					)"
					:key="workout._id"
				>
					<td>{{ workout.title }}</td>
					<td>{{ workout.weekday }}</td>
					<td>{{ workout.time }}</td>
					<td class="flex justify-center align-center">
						<Icon
							@click="addWorkout(workout._id)"
							name="material-symbols:person-add-rounded"
						/>
					</td>
				</tr>
			</tbody>
		</table>
	</section>
</template>

<style lang="scss" scoped>
@use "styles/import" as *;

section {
	.caption,
	& h2 {
		text-transform: uppercase;
		text-align: center;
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

.my-subscription {
	padding: 30px 0;
	@include maxWidth;

	& h2 {
		margin-bottom: 30px;
	}

	& img {
		width: 100%;
		margin-bottom: 20px;
	}

	.current-subscription {
		text-align: center;
		font-family: $font-teko;
		@include fontSize(38px);
		font-weight: 500;
	}
}

.my-registrations {
	@include maxWidth;
	padding-top: 10px;
	padding-bottom: 40px;

	& h2 {
		margin-bottom: 20px;
	}

	& table {
		border: 1px solid #000;
		background-color: black;
		color: white;
		width: 100%;
		@include fontSize(12px);

		& thead {
			background-color: $color-red;
			font-weight: 500;
			text-align: left;

			th {
				padding: 9px 24px;
			}
		}

		& tbody td {
			padding: 7px 24px;
		}

		& span {
			color: $color-red;
			@include fontSize(16px);
		}
	}
}

.available-registrations {
	& table {
		background-color: initial;

		& tbody {
			color: black;

			& td {
				padding: 5px 24px;
			}
		}

		& span {
			color: #48c732;
		}
	}
}
</style>
