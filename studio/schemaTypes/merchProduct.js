import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'merchProduct',
  title: 'Merch',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Produktnamn',
      type: 'string',
      description: 'T.ex. "T-shirt – Bergslagen" eller "Keps – Logo"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'string',
      options: {
        list: [
          {title: 'Kläder', value: 'apparel'},
          {title: 'Accessoarer', value: 'accessory'},
          {title: 'Skiva / Vinyl', value: 'record'},
          {title: 'Övrigt', value: 'other'},
        ],
        layout: 'radio',
      },
      initialValue: 'apparel',
    }),
    defineField({
      name: 'image',
      title: 'Produktbild',
      type: 'image',
      options: {hotspot: true},
      description: 'Helst kvadratisk bild med produkten i fokus, minst 1200×1200 px.',
    }),
    defineField({
      name: 'price',
      title: 'Pris (kr)',
      type: 'number',
      description: 'Priset i svenska kronor, samma som på Bandcamp.',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'description',
      title: 'Kort beskrivning',
      type: 'text',
      rows: 3,
      description: 'T.ex. material, passform eller vad som ingår. Valfritt.',
    }),
    defineField({
      name: 'bandcampUrl',
      title: 'Bandcamp-länk',
      type: 'url',
      description: 'Länken till produktens sida på Bandcamp. Det är hit "Köp"-knappen leder.',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Till salu', value: 'available'},
          {title: 'Kommer snart', value: 'coming'},
          {title: 'Slutsåld', value: 'soldOut'},
        ],
        layout: 'radio',
      },
      initialValue: 'available',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sortering',
      type: 'number',
      description: 'Lägre tal visas först. Lämna tomt för att sortera efter namn.',
    }),
  ],
  orderings: [
    {
      title: 'Sortering',
      name: 'sortOrderAsc',
      by: [{field: 'sortOrder', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      price: 'price',
      status: 'status',
      media: 'image',
    },
    prepare({title, price, status, media}) {
      const statusText = {coming: 'Kommer snart', soldOut: 'Slutsåld'}[status]
      const priceText = price != null ? `${price} kr` : ''
      return {
        title,
        subtitle: [priceText, statusText].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
