<template>
    <article :id="`event-${event.id}`" class="border-t border-gray-200 scroll-mt-20 lg:scroll-mt-6">
        <div class="flex items-center gap-5">
            <h4 class="flex-1 min-w-0">
                <button type="button" :aria-expanded="isOpen" :aria-controls="`event-detail-${event.id}`"
                    class="group flex items-center gap-4 w-full py-4 text-left cursor-pointer focus-visible:outline-3 focus-visible:outline-pink-500"
                    @click="$emit('toggle')">
                    <span class="shrink-0 w-[68px] text-center">
                        <span class="block font-Alegreya font-medium text-[2.75rem] leading-none text-pink-900">
                            {{ event.date_start_day }}.
                        </span>
                        <span class="block text-sm text-gray-600">{{ event.date_start_weekday }}</span>
                    </span>
                    <span class="flex-1 min-w-0">
                        <span
                            class="block text-lg leading-snug font-semibold text-pink-950 transition-colors group-hover:text-pink-700">
                            {{ event.title_short }}
                        </span>
                        <span class="flex flex-wrap gap-x-4 mt-1 text-gray-600">
                            <span class="font-semibold text-gray-900">{{ event.time_start }}–{{ event.time_end }}</span>
                            <span v-if="event.category_label">{{ event.category_label }}</span>
                            <span v-if="event.price">{{ event.price }}</span>
                            <span v-if="showPlace">{{ event.adress }}</span>
                        </span>
                    </span>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="shrink-0 text-pink-700 transition-transform motion-reduce:transition-none"
                        :class="{ 'rotate-180': isOpen }">
                        <path d="M6 9l6 6 6-6" />
                    </svg>
                </button>
            </h4>
            <a v-if="event.reservation_link" :href="event.reservation_link" v-bind="linkAttrs"
                :aria-label="`${shortLabel}: ${event.title}, ${event.date_start_day_month}`"
                class="hidden md:flex shrink-0 w-[140px] min-h-11 items-center justify-center rounded-xl border-2 border-pink-700 text-pink-700 font-semibold transition-colors hover:bg-pink-700 hover:text-white">
                {{ shortLabel }}
            </a>
        </div>

        <div v-show="isOpen" :id="`event-detail-${event.id}`" class="mb-6 p-5 md:p-8 rounded-xl bg-pink-50">
            <div class="description" v-html="event.description" />
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6">
                <a v-if="event.reservation_link" :href="event.reservation_link" v-bind="linkAttrs"
                    class="inline-flex items-center min-h-12 px-6 rounded-xl bg-pink-700 text-white font-bold transition-colors hover:bg-pink-800">
                    {{ event.is_mail_reservation ? 'Přihlásit se e-mailem' : 'Rezervovat místo' }}
                </a>
                <a :href="event.calendar_link" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center min-h-11 font-semibold text-pink-700 underline underline-offset-4 hover:text-pink-900">
                    Přidat do Google Kalendáře
                </a>
            </div>
            <span v-if="event.is_mail_reservation" class="block mt-2 text-gray-600">
                Přihlašuje se na {{ event.reservation_link?.replace('mailto:', '') }}.
            </span>
        </div>
    </article>
</template>

<script setup lang="ts">
import { EventModel } from '~/models/EventModel';

const props = defineProps<{
    event: EventModel
    isOpen: boolean
    showPlace?: boolean
}>()

defineEmits<{ toggle: [] }>()

const shortLabel = computed(() => props.event.is_mail_reservation ? 'Přihlásit se' : 'Rezervovat')
const linkAttrs = computed(() => props.event.is_mail_reservation ? {} : { target: '_blank', rel: 'noopener noreferrer' })
</script>

<style lang="scss" scoped>
.description {
    max-width: 68ch;

    :deep(p) {
        font-size: 1.0625rem;
        line-height: 1.6;
        margin-top: 1rem;
    }

    :deep(p:first-child) {
        margin-top: 0;
        color: var(--color-pink-950);
    }

    :deep(ul) {
        margin-top: .4rem;
        padding-left: 1.25rem;
        list-style: disc;
    }

    :deep(li) {
        margin-top: .3rem;
        color: var(--color-gray-800);
    }
}
</style>
