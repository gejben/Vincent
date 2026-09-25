// Skapar ett gäng testprodukter i Sanity så att Vincent kan prova Merch-typen
// och se hur olika statusar ser ut på /merch. Ta bort dem innan lansering.
// Körs med: npx sanity exec seed-merch-test.mjs --with-user-token
import {getCliClient} from 'sanity/cli'
import {createReadStream} from 'node:fs'

const client = getCliClient({apiVersion: '2024-01-01'})

async function upload(name) {
  const asset = await client.assets.upload(
    'image',
    createReadStream(`../public/merch/placeholder-${name}.svg`),
    {filename: `placeholder-${name}.svg`, contentType: 'image/svg+xml'},
  )
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
}

const img = {
  tshirt: await upload('tshirt'),
  cap: await upload('cap'),
  vinyl: await upload('vinyl'),
}

const BANDCAMP = 'https://bandcamp.com/'

const products = [
  {
    _id: 'merch-test-tshirt',
    title: 'T-shirt – Bergslagen (test)',
    category: 'apparel',
    image: img.tshirt,
    price: 299,
    description: 'Svart t-shirt i ekologisk bomull med tryck på bröstet. Unisex, S–XXL.',
    bandcampUrl: BANDCAMP,
    status: 'available',
    sortOrder: 1,
  },
  {
    _id: 'merch-test-cap',
    title: 'Keps – Logo (test)',
    category: 'accessory',
    image: img.cap,
    price: 249,
    description: 'Mörkgrön keps med broderad logga. Justerbar i nacken.',
    bandcampUrl: BANDCAMP,
    status: 'available',
    sortOrder: 2,
  },
  {
    _id: 'merch-test-tshirt-66an',
    title: 'T-shirt – 66an (test)',
    category: 'apparel',
    image: img.tshirt,
    price: 299,
    description: 'Benvit t-shirt med texten från 66an på ryggen. Slutsåld – visar hur det ser ut.',
    bandcampUrl: BANDCAMP,
    status: 'soldOut',
    sortOrder: 3,
  },
  {
    _id: 'merch-test-vinyl',
    title: 'Vinyl – Kommande skiva (test)',
    category: 'record',
    image: img.vinyl,
    price: 349,
    description: '12" vinyl, 180 g. Utan Bandcamp-länk – visar "Kommer snart" utan knapp.',
    status: 'coming',
    sortOrder: 4,
  },
  {
    _id: 'merch-test-vinyl-preorder',
    title: 'Vinyl – Förbeställning (test)',
    category: 'record',
    image: img.vinyl,
    price: 349,
    description: 'Samma skiva men med Bandcamp-länk – visar "Förbeställ på Bandcamp".',
    bandcampUrl: BANDCAMP,
    status: 'coming',
    sortOrder: 5,
  },
  {
    _id: 'merch-test-tote',
    title: 'Tygkasse (test)',
    category: 'other',
    price: 149,
    description: 'Utan bild – visar hur en produkt ser ut innan bilden är uppladdad.',
    bandcampUrl: BANDCAMP,
    status: 'available',
    sortOrder: 6,
  },
]

let tx = client.transaction()
for (const p of products) tx = tx.createOrReplace({_type: 'merchProduct', ...p})
// Ta bort det gamla enstaka utkastet så det inte ligger dubbelt
tx = tx.delete('drafts.merch-test-tshirt')
await tx.commit()

console.log(`Publicerade ${products.length} testprodukter.`)
