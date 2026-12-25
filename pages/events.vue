<template>
    <section class="bg-white">
        <div class="max-w-[1280px] mx-auto px-6 pt-[92px] lg:pt-10 pb-16">
            <h1 class="text-pink-900!">Události</h1>
            <p class="mt-2 mb-7">Kurzy, workshopy a setkání v Kroměříži.</p>

            <div v-if="nextEvent" class="flex flex-col md:flex-row rounded-2xl overflow-hidden bg-pink-900 text-white">
                <div class="relative min-h-[240px] md:min-h-[440px] md:flex-[1.35]">
                    <NuxtImg :key="nextEvent.category" :src="nextEvent.category_image.src"
                        :alt="nextEvent.category_image.alt"
                        class="absolute inset-0 w-full h-full object-cover object-[60%_50%]" densities="1x"
                        sizes="sm:100vw md:60vw lg:740px" format="webp" quality="90" />
                </div>
                <div class="flex flex-col justify-center md:flex-1 p-6 lg:p-10">
                    <span class="font-semibold text-pink-200">Nejbližší termín</span>
                    <span class="mt-1 font-Alegreya font-medium text-5xl lg:text-7xl leading-none">
                        {{ nextEvent.date_start_day_month }}
                    </span>
                    <span class="mt-2 text-lg">
                        {{ nextEvent.date_start_weekday }}, {{ nextEvent.time_start }}–{{ nextEvent.time_end }}
                    </span>
                    <h2 class="mt-6 mb-0! text-2xl! font-semibold! text-white!">{{ nextEvent.title }}</h2>
                    <p v-if="nextEvent.excerpt" class="mt-2 text-base! text-pink-100!">{{ nextEvent.excerpt }}</p>
                    <div class="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
                        <a v-if="nextEvent.reservation_link" :href="nextEvent.reservation_link"
                            :target="nextEvent.is_mail_reservation ? undefined : '_blank'" rel="noopener noreferrer"
                            class="inline-flex items-center min-h-12 px-6 rounded-xl bg-white text-pink-900 font-bold transition-colors hover:bg-pink-200">
                            {{ nextEvent.is_mail_reservation ? 'Přihlásit se e-mailem' : 'Rezervovat místo' }}
                        </a>
                        <button type="button"
                            class="min-h-11 font-semibold underline underline-offset-4 cursor-pointer hover:text-pink-200"
                            @click="openEventById(nextEvent.id)">
                            Co tě čeká
                        </button>
                    </div>
                </div>
            </div>
            <div v-else class="flex justify-center py-12">
                <NoEvents />
            </div>
        </div>
    </section>

    <section v-if="events.length" class="bg-white" aria-labelledby="terminy">
        <div class="max-w-[1280px] mx-auto px-6 pb-20">
            <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                <h2 id="terminy" class="mb-0!">Nadcházející termíny</h2>
                <div v-if="filters.length > 2" role="group" aria-label="Filtr událostí" class="flex flex-wrap gap-2">
                    <button v-for="filter in filters" :key="filter.key" type="button"
                        :aria-pressed="activeFilter === filter.key"
                        class="min-h-11 px-4 rounded-full border font-semibold transition-colors cursor-pointer" :class="activeFilter === filter.key
                            ? 'bg-pink-900 border-pink-900 text-white'
                            : 'bg-white border-pink-400 text-pink-900 hover:bg-pink-100'"
                        @click="activeFilter = filter.key">
                        {{ filter.label }} ({{ filter.count }})
                    </button>
                </div>
            </div>

            <div v-for="month in months" :key="month.key" class="flex flex-col md:flex-row gap-x-8 gap-y-3 mt-11">
                <h3 class="md:w-[160px] shrink-0 md:pt-5 font-Alegreya font-medium! text-3xl! text-pink-700!">
                    {{ month.name }}
                    <span class="md:block md:mt-1 font-OpenSans text-base font-normal text-gray-600">{{ month.year }}</span>
                </h3>
                <div class="flex-1 min-w-0 border-b border-gray-200">
                    <EventRow v-for="event in month.events" :key="event.id" :event="event"
                        :is-open="openedEventId === event.id" :show-place="places.length > 1"
                        @toggle="openedEventId = openedEventId === event.id ? null : event.id" />
                </div>
            </div>

        </div>
    </section>

    <section v-if="places.length" class="bg-pink-100" aria-labelledby="misto">
        <div class="max-w-[1280px] mx-auto px-6 py-14 flex flex-col gap-10">
            <h2 id="misto" class="mb-0!">Kde se potkáme</h2>
            <div v-for="place in places" :key="place.adress"
                class="flex flex-col md:flex-row md:items-center gap-x-14 gap-y-6">
                <div class="md:flex-1">
                    <p><strong>{{ place.name }}</strong><br>{{ place.street }}</p>
                    <p v-if="places.length === 1" class="mt-3 text-base!">Konají se tu všechny vypsané termíny.</p>
                    <a v-if="place.map_url" :href="place.map_url" target="_blank" rel="noopener noreferrer"
                        class="inline-flex items-center min-h-12 mt-5 px-6 rounded-xl border-2 border-pink-700 text-pink-700 font-bold transition-colors hover:bg-pink-700 hover:text-white">
                        Otevřít v mapách
                    </a>
                </div>
                <NuxtImg v-if="place.map_image" :src="`/maps/${place.map_image}`" :alt="`Mapa: ${place.adress}`"
                    class="w-full md:flex-[1.8] md:min-w-0 h-[240px] md:h-[340px] object-cover rounded-xl" densities="1x"
                    sizes="sm:100vw md:60vw lg:800px" format="webp" quality="90" loading="lazy" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { EventModel, eventCategories } from '~/models/EventModel';
import type { Event, EventCategory } from '~/types/types';
import { socialLinks } from '~/utils/navigation';
import rawEvents from '@/data/events.json'

const route = useRoute();

// Stránka se generuje staticky: hydratace použije čas buildu, po načtení se přepne na aktuální
const now = useState('events-now', () => Date.now())

const events = computed(() => (rawEvents as Event[])
    .filter(event => new Date(event.date_end).getTime() > now.value)
    .sort((a, b) => new Date(a.date_start).getTime() - new Date(b.date_start).getTime())
    .map(event => new EventModel(event)))

const nextEvent = computed(() => events.value[0])

const activeFilter = ref<EventCategory | 'all'>('all')
const openedEventId = ref<number | null>(null)

const filters = computed(() => [
    { key: 'all' as const, label: 'Vše', count: events.value.length },
    ...(Object.keys(eventCategories) as EventCategory[]).map(key => ({
        key,
        label: eventCategories[key].filter,
        count: events.value.filter(event => event.category === key).length,
    })).filter(({ count }) => count > 0),
])

const months = computed(() => {
    const groups: { key: string, name: string, year: number, events: EventModel[] }[] = []
    for (const event of events.value) {
        if (activeFilter.value !== 'all' && event.category !== activeFilter.value) continue
        const key = `${event.year}-${event.month_name}`
        let group = groups.at(-1)
        if (group?.key !== key) {
            group = { key, name: event.month_name, year: event.year, events: [] }
            groups.push(group)
        }
        group!.events.push(event)
    }
    return groups
})

const places = computed(() => {
    const unique = new Map(events.value.map(event => [event.adress, event]))
    return [...unique.values()].map(({ adress, map_image, map_url }) => {
        const [name, ...street] = adress.split(' - ')
        return { adress, name, street: street.join(' - '), map_image, map_url }
    })
})

const openEventById = async (eventId: number) => {
    if (!events.value.some(event => event.id === eventId)) return
    activeFilter.value = 'all'
    openedEventId.value = eventId
    await nextTick()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`event-${eventId}`)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

onMounted(() => {
    now.value = Date.now()
    if (route.query.eventId) {
        setTimeout(() => openEventById(Number(route.query.eventId)), 100)
    }
})
</script>
