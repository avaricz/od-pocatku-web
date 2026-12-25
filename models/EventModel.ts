import type { Event, EventCategory } from "~/types/types";

type EventCategoryInfo = {
    filter: string
    label?: string
    // Fotka u nejbližšího termínu na /events
    image: { src: string, alt: string }
}

export const eventCategories: Record<EventCategory, EventCategoryInfo> = {
    kurz: {
        filter: 'Předporodní kurzy',
        label: 'Předporodní kurz',
        image: { src: '/img/9071_org.jpg', alt: 'Ženy sedí v kruhu se zavřenýma očima kolem svíčky' },
    },
    pary: {
        filter: 'Pro páry',
        label: 'Pro páry',
        image: { src: '/img/45_org.jpeg', alt: 'Muž masíruje partnerku ležící na boku na podložce' },
    },
    deti: {
        filter: 'Pro děti',
        label: 'Pro děti a rodiče',
        image: { src: '/img/8_org.jpeg', alt: 'Maminky s malými dětmi sedí v kruhu kolem lektorky' },
    },
    // Události bez vyplněné kategorie
    ostatni: {
        filter: 'Ostatní',
        image: { src: '/img/9101_org.jpg', alt: 'Tibetské mísy, svíčky a květiny na vzorované dece' },
    },
}

export class EventModel {

    id: number
    title: string
    title_short: string
    category: EventCategory
    category_label?: string
    category_image: { src: string, alt: string }
    adress: string
    price?: string
    image_url?: string
    description?: string
    excerpt?: string
    reservation_link?: string
    is_mail_reservation: boolean
    calendar_link: string
    date_start: string
    date_start_day: string
    date_start_month: string
    date_start_day_month: string
    date_start_weekday: string
    month_name: string
    year: number
    date_end: string
    time_start: string
    time_end: string
    map_image?: string
    map_url?: string

    constructor (event: Event) {
        this.id = event.id
        this.title = event.title
        this.title_short = event.title.replace(/^Předporodní kurz:\s*/, '')
        this.category = event.category && event.category in eventCategories ? event.category : 'ostatni'
        this.category_label = eventCategories[this.category].label
        this.category_image = eventCategories[this.category].image
        this.adress = event.adress
        this.price = event.price?.replace(/,-/, ' Kč')
        this.image_url = event.image_url
        // Popisy v datech mají ručně psané pomlčky a <br>, odrážky a mezery řeší styly
        this.description = event.description
            ?.replace(/<li>\s*-\s*/g, '<li>')
            .replace(/<br\s*\/?>/g, '')
        this.excerpt = event.description?.match(/<p>(.*?)<\/p>/s)?.[1]?.replace(/<[^>]+>/g, '')
        this.reservation_link = event.reservation_link
        this.is_mail_reservation = !!event.reservation_link?.startsWith('mailto:')

        const startDate = new Date(event.date_start)
        const endDate = new Date(event.date_end)
        this.date_start = startDate.toLocaleDateString('cs-CZ')

        this.date_start_day = startDate.getDate().toString()

        this.date_start_month = startDate.toLocaleDateString('cs-CZ', { month: 'long'})

        this.date_start_day_month = startDate.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long' })
        this.date_start_weekday = startDate.toLocaleDateString('cs-CZ', { weekday: 'long' })

        const month = startDate.toLocaleDateString('cs-CZ', { month: 'long' })
        this.month_name = month.charAt(0).toUpperCase() + month.slice(1)
        this.year = startDate.getFullYear()

        this.date_end = endDate.toLocaleDateString('cs-CZ')
        this.time_start = startDate.toLocaleTimeString('cs-CZ', { hour: 'numeric', minute: '2-digit' })
        this.time_end = endDate.toLocaleTimeString('cs-CZ', { hour: 'numeric', minute: '2-digit' })

        this.map_image = event.map_image
        this.map_url = event.map_url

        // "2027-01-09 09:00:00" -> "20270109T090000"
        const calendarDate = (date: string) => date.replace(/[-:]/g, '').replace(' ', 'T')
        this.calendar_link = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
            action: 'TEMPLATE',
            text: event.title,
            dates: `${calendarDate(event.date_start)}/${calendarDate(event.date_end)}`,
            ctz: 'Europe/Prague',
            location: event.adress,
        })
    }
}
